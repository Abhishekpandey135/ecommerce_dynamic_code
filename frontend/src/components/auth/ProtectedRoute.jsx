import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { isAdminRole } from '../../utils/roles';

export const ProtectedRoute = ({ children, adminOnly = false, customerOnly = false }) => {
  const location = useLocation();
  const { user, isAuthenticated, bootstrapping } = useSelector((s) => s.auth);
  const hasToken = !!localStorage.getItem('accessToken');

  if (bootstrapping && hasToken && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse font-cormorant text-lg text-primary">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated && !hasToken) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  if (user) {
    if (adminOnly && !isAdminRole(user.role)) {
      return <Navigate to="/dashboard" replace />;
    }
    if (customerOnly && isAdminRole(user.role)) {
      return <Navigate to="/admin" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
