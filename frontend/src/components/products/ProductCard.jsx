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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group card-luxury overflow-hidden"
    >
      <Link to={`/product/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs px-2 py-1 tracking-wider">
            -{discount}%
          </span>
        )}
        {product.isNewArrival && (
          <span className="absolute top-3 right-3 bg-gold text-white text-xs px-2 py-1 tracking-wider">
            NEW
          </span>
        )}
        <button
          className="absolute bottom-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent hover:text-white"
          onClick={(e) => e.preventDefault()}
          aria-label="Add to wishlist"
        >
          <FiHeart size={18} />
        </button>
      </Link>
      <div className="p-4">
        <p className="text-xs text-primary tracking-widest uppercase mb-1">
          {product.subcategory || product.category?.name}
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-cormorant text-lg text-dark hover:text-primary transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-poppins font-medium text-dark">₹{product.price?.toLocaleString()}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-dark/40 line-through">
              ₹{product.compareAtPrice?.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
