import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getPostAuthPath } from '../../utils/roles';

const AuthRedirect = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((s) => s.auth);

  useEffect(() => {
    if (isAuthenticated && user?.role) {
      navigate(getPostAuthPath(user.role), { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  return null;
};

export default AuthRedirect;
