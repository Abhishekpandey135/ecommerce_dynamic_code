import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiShoppingBag, FiHeart, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { selectCartCount, selectCartTotal } from '../../store/cartSlice';
import { setMobileMenuOpen } from '../../store/uiSlice';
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
  const { mobileMenuOpen } = useSelector((s) => s.ui);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-dark text-white text-center text-xs sm:text-sm py-2 tracking-wide px-4">
        Worldwide Shipping · Express Available · Processing 1–3 Business Days · Free shipping above ₹2,999
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <div className="flex items-center gap-6 lg:gap-10 flex-1 min-w-0">
            <button className="lg:hidden p-1 flex-shrink-0" onClick={() => dispatch(setMobileMenuOpen(!mobileMenuOpen))}>
              {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

            <Link to="/" className="flex-shrink-0">
              <img src="/logo.png" alt="BohoBlockPrinted" className="h-11 md:h-14 object-contain" />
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
                <button className="flex items-center gap-1 text-xs font-poppins font-medium tracking-widest uppercase text-dark hover:text-primary whitespace-nowrap">
                  More <FiChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 pt-2 hidden group-hover:block z-50">
                  <div className="bg-white shadow-luxury border border-secondary/30 py-2 min-w-[180px]">
                    {moreLinks.map((link) => (
                      <Link key={link.path} to={link.path} className="block px-4 py-2 text-xs tracking-widest uppercase hover:bg-background hover:text-primary">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {isAuthenticated && user ? (
              <div className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase">
                <span className="text-dark/60">Hi, {user.firstName}</span>
                {isAdminRole(user.role) ? (
                  <Link to="/admin" className="text-gold font-medium hover:underline">Admin</Link>
                ) : (
                  <Link to="/dashboard" className="text-primary font-medium hover:underline">Account</Link>
                )}
                <button onClick={handleLogout} className="text-dark/50 hover:text-accent">Logout</button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="hidden sm:block text-xs font-poppins font-medium tracking-widest uppercase text-dark hover:text-primary transition-colors whitespace-nowrap"
              >
                Login / Register
              </Link>
            )}

            <Link to="/shop" className="p-1.5 hover:text-primary transition-colors" aria-label="Search">
              <FiSearch size={18} />
            </Link>
            <Link to="/wishlist" className="p-1.5 hover:text-primary transition-colors hidden sm:block" aria-label="Wishlist">
              <FiHeart size={18} />
            </Link>
            <Link to="/cart" className="flex items-center gap-1.5 p-1.5 hover:text-primary transition-colors" aria-label="Cart">
              <div className="relative">
                <FiShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline text-xs text-dark/70">₹{cartTotal.toLocaleString()}</span>
            </Link>

            {!isAuthenticated && (
              <Link to="/auth" className="sm:hidden text-xs font-medium tracking-wider uppercase text-primary">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t bg-white"
          >
            <nav className="flex flex-col p-4 gap-3">
              {[...navLinks, ...moreLinks].map((link) => (
                <Link key={link.path} to={link.path} onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="text-sm tracking-widest uppercase py-2 border-b border-secondary/20">
                  {link.label}
                </Link>
              ))}
              {!isAuthenticated ? (
                <Link to="/auth" onClick={() => dispatch(setMobileMenuOpen(false))} className="btn-primary text-center text-xs mt-2">
                  Login / Register
                </Link>
              ) : (
                <>
                  <Link to={isAdminRole(user?.role) ? '/admin' : '/dashboard'} className="text-sm text-primary py-2">
                    {isAdminRole(user?.role) ? 'Admin Panel' : 'My Account'}
                  </Link>
                  <button onClick={handleLogout} className="text-sm text-accent text-left">Logout</button>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
