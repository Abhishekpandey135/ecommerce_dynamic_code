import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiHome, FiGrid, FiShoppingBag, FiUser, FiHeart } from 'react-icons/fi';
import { selectCartCount } from '../../store/cartSlice';
import { isAdminRole } from '../../utils/roles';

const MobileBottomNav = () => {
  const cartCount = useSelector(selectCartCount);
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  const accountPath = isAuthenticated
    ? (isAdminRole(user?.role) ? '/admin' : '/dashboard')
    : '/auth';

  const items = [
    { to: '/', label: 'Home', icon: FiHome, end: true },
    { to: '/shop', label: 'Shop', icon: FiGrid },
    { to: '/wishlist', label: 'Wishlist', icon: FiHeart },
    { to: '/cart', label: 'Cart', icon: FiShoppingBag, badge: cartCount },
    { to: accountPath, label: 'Account', icon: FiUser },
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-secondary/40 pb-[env(safe-area-inset-bottom)]"
      aria-label="Mobile navigation"
    >
      <ul className="grid grid-cols-5 h-16">
        {items.map(({ to, label, icon: Icon, end, badge }) => (
          <li key={label}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-0.5 h-full text-[10px] tracking-wide uppercase transition-colors ${
                  isActive ? 'text-primary' : 'text-dark/50 active:text-primary'
                }`
              }
            >
              <span className="relative">
                <Icon size={20} strokeWidth={1.75} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 bg-accent text-white text-[9px] rounded-full flex items-center justify-center font-medium">
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </span>
              <span className="font-poppins font-medium">{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileBottomNav;
