import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const ProductCard = ({ product, index = 0 }) => {
  const image = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80';
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : product.discount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      className="group card-luxury overflow-hidden h-full flex flex-col"
    >
      <Link to={`/product/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-accent text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 tracking-wider">
            -{discount}%
          </span>
        )}
        {product.isNewArrival && (
          <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-gold text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 tracking-wider">
            NEW
          </span>
        )}
        <button
          type="button"
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 p-2 bg-white/90 rounded-full
                     opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity
                     active:bg-accent active:text-white hover:bg-accent hover:text-white touch-manipulation"
          onClick={(e) => e.preventDefault()}
          aria-label="Add to wishlist"
        >
          <FiHeart size={16} />
        </button>
      </Link>
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col">
        <p className="text-[10px] sm:text-xs text-primary tracking-widest uppercase mb-0.5 sm:mb-1 line-clamp-1">
          {product.subcategory || product.category?.name}
        </p>
        <Link to={`/product/${product.slug}`} className="flex-1">
          <h3 className="font-cormorant text-sm sm:text-lg text-dark hover:text-primary transition-colors line-clamp-2 leading-snug">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-1.5 sm:mt-2 flex-wrap">
          <span className="font-poppins font-medium text-sm sm:text-base text-dark">
            ₹{product.price?.toLocaleString()}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs sm:text-sm text-dark/40 line-through">
              ₹{product.compareAtPrice?.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
