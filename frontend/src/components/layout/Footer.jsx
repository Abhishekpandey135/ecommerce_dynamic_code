import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiMail } from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-secondary mt-12 sm:mt-20 mb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          <div>
            <img src="/logo.png" alt="Maa Durga Collection" className="h-16 sm:h-20 mb-4" />
            <p className="font-cormorant text-base sm:text-lg italic text-secondary/80">
              Ethnic Wear · Divine Beauty
            </p>
            <p className="text-sm mt-2 text-secondary/60">
              Traditional · Festive · Everyday Ethnic
            </p>
            <p className="text-xs mt-3 text-secondary/50 leading-relaxed">
              Worldwide Shipping · Express Available · Processing 1–3 Business Days
            </p>
            <div className="flex gap-3 mt-5">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="touch-target flex items-center justify-center hover:text-gold transition-colors" aria-label="Instagram">
                <FiInstagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="touch-target flex items-center justify-center hover:text-gold transition-colors" aria-label="Facebook">
                <FiFacebook size={20} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="touch-target flex items-center justify-center hover:text-gold transition-colors" aria-label="Pinterest">
                <FaPinterestP size={18} />
              </a>
              <a href="mailto:hello@bohoblockprinted.com" className="touch-target flex items-center justify-center hover:text-gold transition-colors" aria-label="Email">
                <FiMail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-playfair text-gold text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-gold transition-colors">All Products</Link></li>
              <li><Link to="/new-arrivals" className="hover:text-gold transition-colors">New Arrivals</Link></li>
              <li><Link to="/best-sellers" className="hover:text-gold transition-colors">Best Sellers</Link></li>
              <li><Link to="/shop?category=women-clothing" className="hover:text-gold transition-colors">Women Clothing</Link></li>
              <li><Link to="/shop?category=home-decor" className="hover:text-gold transition-colors">Home Decor</Link></li>
              <li><Link to="/shop?category=jackets-outerwear" className="hover:text-gold transition-colors">Jackets & Outerwear</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-gold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link to="/wholesale" className="hover:text-gold transition-colors">Wholesale Inquiry</Link></li>
              <li><Link to="/track-order" className="hover:text-gold transition-colors">Track Your Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-gold text-lg mb-4">Policies</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shipping-policy" className="hover:text-gold transition-colors">Shipping Policy</Link></li>
              <li><Link to="/return-policy" className="hover:text-gold transition-colors">Return Policy</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
            <h4 className="font-playfair text-gold text-lg mb-4 mt-8">Newsletter</h4>
            <p className="text-sm text-secondary/70 mb-4">
              Subscribe for exclusive offers and artisan stories.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 bg-dark border border-secondary/30 text-secondary text-sm focus:outline-none focus:border-gold"
              />
              <button type="submit" className="bg-gold text-dark py-2 text-sm tracking-widest uppercase hover:bg-primary hover:text-white transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-secondary/20 mt-12 pt-8 text-center text-sm text-secondary/50">
          <p>&copy; {new Date().getFullYear()} Maa Durga Collection. All rights reserved. Ethnic Wear · Divine Beauty.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
