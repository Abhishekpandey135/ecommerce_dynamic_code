import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiSearch, FiShoppingBag, FiHeart, FiChevronDown, FiUser } from 'react-icons/fi';
import { selectCartCount, selectCartTotal } from '../../store/cartSlice';
import { logout } from '../../store/authSlice';
import { isAdminRole } from '../../utils/roles';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'New Arrivals', path: '/new-arrivals' },
  { label: 'Best Sellers', path: '/best-sellers' },
];

const moreLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Wholesale Inquiry', path: '/wholesale' },
  { label: 'Track Your Order', path: '/track-order' },
  { label: 'Shipping Policy', path: '/shipping-policy' },
];

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const { isAuthenticated, user } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Announcement — short on mobile */}
      <div className="bg-dark text-white text-center text-[10px] sm:text-xs py-1.5 sm:py-2 tracking-wide px-3">
        <span className="sm:hidden">Free shipping above ₹2,999</span>
        <span className="hidden sm:inline">
          Worldwide Shipping · Express Available · Free shipping above ₹2,999
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20 gap-2 sm:gap-4">
          {/* Left: logo + desktop nav */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-8 flex-1 min-w-0">
            <Link to="/" className="flex-shrink-0">
              <img
                src="/logo.png"
                alt="Maa Durga Collection"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-xs font-poppins font-medium tracking-widest uppercase text-dark hover:text-primary transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 text-xs font-poppins font-medium tracking-widest uppercase text-dark hover:text-primary whitespace-nowrap"
                >
                  More <FiChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 pt-2 hidden group-hover:block z-50">
                  <div className="bg-white shadow-luxury border border-secondary/30 py-2 min-w-[180px]">
                    {moreLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-4 py-2 text-xs tracking-widest uppercase hover:bg-background hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-0.5 sm:gap-2 flex-shrink-0">
            {isAuthenticated && user ? (
              <div className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase mr-1">
                <span className="text-dark/60">Hi, {user.firstName}</span>
                {isAdminRole(user.role) ? (
                  <Link to="/admin" className="text-gold font-medium hover:underline">Admin</Link>
                ) : (
                  <Link to="/dashboard" className="text-primary font-medium hover:underline">Account</Link>
                )}
                <button type="button" onClick={handleLogout} className="text-dark/50 hover:text-accent">Logout</button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="hidden sm:block text-xs font-poppins font-medium tracking-widest uppercase text-dark hover:text-primary transition-colors whitespace-nowrap px-2"
              >
                Login
              </Link>
            )}

            <Link
              to="/shop"
              className="touch-target flex items-center justify-center hover:text-primary transition-colors"
              aria-label="Search products"
            >
              <FiSearch size={20} />
            </Link>
            <Link
              to="/wishlist"
              className="touch-target hidden sm:flex items-center justify-center hover:text-primary transition-colors"
              aria-label="Wishlist"
            >
              <FiHeart size={20} />
            </Link>
            <Link
              to={isAuthenticated ? (isAdminRole(user?.role) ? '/admin' : '/dashboard') : '/auth'}
              className="touch-target hidden sm:flex lg:hidden items-center justify-center hover:text-primary transition-colors"
              aria-label="Account"
            >
              <FiUser size={20} />
            </Link>
            <Link
              to="/cart"
              className="touch-target flex items-center justify-center gap-1.5 hover:text-primary transition-colors"
              aria-label="Cart"
            >
              <span className="relative">
                <FiShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-0.5 bg-accent text-white text-[9px] rounded-full flex items-center justify-center font-medium">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </span>
              <span className="hidden lg:inline text-xs text-dark/70">₹{cartTotal.toLocaleString()}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
