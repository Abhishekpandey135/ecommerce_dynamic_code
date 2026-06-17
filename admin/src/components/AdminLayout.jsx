import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
  FiGrid, FiPackage, FiShoppingCart, FiUsers, FiTag,
  FiMessageSquare, FiSettings, FiLogOut, FiMenu, FiX,
} from 'react-icons/fi';
import { useState } from 'react';

const navItems = [
  { path: '/', icon: FiGrid, label: 'Dashboard' },
  { path: '/products', icon: FiPackage, label: 'Products' },
  { path: '/orders', icon: FiShoppingCart, label: 'Orders' },
  { path: '/customers', icon: FiUsers, label: 'Customers' },
  { path: '/coupons', icon: FiTag, label: 'Coupons' },
  { path: '/reviews', icon: FiMessageSquare, label: 'Reviews' },
  { path: '/settings', icon: FiSettings, label: 'Settings' },
];

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-dark text-secondary transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform`}>
        <div className="p-6 border-b border-secondary/20">
          <img src="/logo.png" alt="BohoBlockPrinted" className="h-12 mx-auto" />
          <p className="text-center text-xs text-gold mt-2 tracking-widest uppercase">Admin Portal</p>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded text-sm transition-colors ${
                location.pathname === item.path ? 'bg-primary text-white' : 'hover:bg-white/10'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-8 py-3 text-sm text-accent hover:text-white mt-auto absolute bottom-4">
          <FiLogOut size={18} /> Logout
        </button>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <FiMenu size={24} />
          </button>
          <h2 className="font-playfair text-xl text-dark">
            {navItems.find((n) => n.path === location.pathname)?.label || 'Admin'}
          </h2>
          <div className="text-sm text-dark/60">BohoBlockPrinted</div>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
