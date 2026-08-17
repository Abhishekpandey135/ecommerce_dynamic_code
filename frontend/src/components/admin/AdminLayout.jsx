import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiGrid, FiPackage, FiShoppingCart, FiUsers, FiTag,
  FiMessageSquare, FiSettings, FiLogOut, FiMenu, FiX, FiExternalLink, FiFolder,
} from 'react-icons/fi';
import { useState } from 'react';
import { logout } from '../../store/authSlice';

const navItems = [
  { path: '/admin', icon: FiGrid, label: 'Dashboard', end: true },
  { path: '/admin/categories', icon: FiFolder, label: 'Categories' },
  { path: '/admin/products', icon: FiPackage, label: 'Products' },
  { path: '/admin/orders', icon: FiShoppingCart, label: 'Orders' },
  { path: '/admin/customers', icon: FiUsers, label: 'Customers' },
  { path: '/admin/coupons', icon: FiTag, label: 'Coupons' },
  { path: '/admin/reviews', icon: FiMessageSquare, label: 'Reviews' },
  { path: '/admin/settings', icon: FiSettings, label: 'Settings' },
];

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path, end) => {
    if (end) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const currentPage = navItems.find((n) => isActive(n.path, n.end))?.label || 'Admin';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="px-5 py-5 border-b border-white/10">
        <Link to="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
          <img src="/logo.png" alt="Maa Durga Collection" className="h-11 w-11 object-contain rounded-sm bg-background/90 p-0.5 flex-shrink-0" />
          <div className="min-w-0">
            <p className="font-playfair text-sm text-gold leading-tight">Maa Durga Collection</p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-secondary/70">Admin Portal</p>
          </div>
        </Link>
        {user && (
          <div className="mt-4 px-3 py-2 rounded bg-white/5 border border-white/10">
            <p className="text-sm text-white font-medium truncate">
              {user.firstName}{user.lastName ? ` ${user.lastName}` : ''}
            </p>
            <p className="text-[11px] text-secondary/60 truncate">{user.email}</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const active = isActive(item.path, item.end);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${
                active
                  ? 'bg-primary text-white shadow-md shadow-primary/30 font-medium'
                  : 'text-secondary/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <item.icon size={17} className={active ? 'text-white' : 'text-gold/70'} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10 space-y-0.5">
        <Link
          to="/"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-secondary/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <FiExternalLink size={17} className="text-gold/70" />
          View Store
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-accent hover:bg-accent/20 hover:text-white transition-colors"
        >
          <FiLogOut size={17} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 flex flex-col
          bg-dark text-secondary
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          shadow-luxury-lg lg:shadow-none`}
      >
        {/* Mobile close */}
        <button
          className="lg:hidden absolute top-4 right-4 p-1 text-secondary/60 hover:text-white"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        >
          <FiX size={20} />
        </button>

        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-secondary/30 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded hover:bg-background text-dark"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={22} />
            </button>
            <h2 className="font-playfair text-xl text-dark">{currentPage}</h2>
          </div>
          <span className="text-[10px] bg-gold/15 text-gold border border-gold/30 px-3 py-1 rounded-full uppercase tracking-widest font-medium flex-shrink-0">
            {user?.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-auto bg-gray-50/80">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
