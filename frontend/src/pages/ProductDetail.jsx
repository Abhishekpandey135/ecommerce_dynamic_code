import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, Zoom } from 'swiper/modules';
import { FiHeart, FiMinus, FiPlus, FiStar, FiTruck, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import ProductCard from '../components/products/ProductCard';
import api from '../utils/api';
import { addToCart } from '../store/cartSlice';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/zoom';

const ProductDetail = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${slug}`)
      .then(({ data }) => {
        setProduct(data.product);
        setRelated(data.related || []);
        if (data.product.sizes?.length) setSelectedSize(data.product.sizes[0]);
        if (data.product.colors?.length) setSelectedColor(data.product.colors[0].name);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    try {
      await dispatch(addToCart({
        productId: product._id,
        quantity,
        size: selectedSize,
        color: selectedColor,
      })).unwrap();
      toast.success('Added to cart');
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="skeleton aspect-square" />
          <div className="space-y-4">
            <div className="skeleton h-8 w-3/4" />
            <div className="skeleton h-6 w-1/4" />
            <div className="skeleton h-32" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="font-playfair text-2xl mb-4">Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [{ url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }];

  return (
    <>
      <SEO
        title={product.seo?.metaTitle || product.title}
        description={product.seo?.metaDescription || product.shortDescription}
        image={images[0]?.url}
        url={`/product/${product.slug}`}
        type="product"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.title,
          description: product.shortDescription,
          image: images.map((i) => i.url),
          offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'INR',
            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Swiper
              modules={[Navigation, Thumbs, Zoom]}
              navigation
              thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
              zoom
              className="mb-4"
            >
              {images.map((img, i) => (
                <SwiperSlide key={i}>
                  <div className="swiper-zoom-container aspect-square">
                    <img src={img.url} alt={img.alt || product.title} className="w-full h-full object-cover" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <Swiper
              modules={[Thumbs]}
              onSwiper={setThumbsSwiper}
              spaceBetween={8}
              slidesPerView={4}
              watchSlidesProgress
            >
              {images.map((img, i) => (
                <SwiperSlide key={i} className="cursor-pointer">
                  <img src={img.url} alt="" className="aspect-square object-cover border-2 border-transparent hover:border-primary" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <p className="text-xs text-primary tracking-widest uppercase mb-2">
              {product.subcategory}
            </p>
            <h1 className="font-playfair text-3xl md:text-4xl text-dark mb-4">{product.title}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} size={14} className={i < Math.round(product.rating) ? 'text-gold fill-gold' : 'text-secondary'} />
                ))}
              </div>
              <span className="text-sm text-dark/60">({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="font-poppins text-2xl font-medium">₹{product.price?.toLocaleString()}</span>
              {product.compareAtPrice && (
                <>
                  <span className="text-lg text-dark/40 line-through">₹{product.compareAtPrice?.toLocaleString()}</span>
                  <span className="bg-accent text-white text-xs px-2 py-1">
                    {product.discount || Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="font-cormorant text-lg text-dark/70 mb-8 leading-relaxed">
              {product.shortDescription}
            </p>

            {product.colors?.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Color: {selectedColor}</p>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-8 h-8 rounded-full border-2 ${selectedColor === c.name ? 'border-primary' : 'border-secondary'}`}
                      style={{ backgroundColor: c.hex || '#D8C3A5' }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm border ${selectedSize === size ? 'border-primary bg-primary text-white' : 'border-secondary hover:border-primary'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-secondary">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-secondary/30">
                  <FiMinus size={16} />
                </button>
                <span className="px-4 font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-secondary/30">
                  <FiPlus size={16} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1">Add to Cart</button>
              <button className="p-3 border border-secondary hover:border-accent hover:text-accent transition-colors">
                <FiHeart size={20} />
              </button>
            </div>

            <div className="flex gap-6 text-sm text-dark/60 mb-8">
              <div className="flex items-center gap-2"><FiTruck /> Free shipping over ₹2,999</div>
              <div className="flex items-center gap-2"><FiShield /> Ethically handmade</div>
            </div>

            <div className="border-t border-secondary/30 pt-6">
              <div className="flex gap-6 border-b border-secondary/30 mb-4">
                {['details', 'care', 'shipping'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2 text-sm tracking-wider uppercase ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-dark/60'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {activeTab === 'details' && (
                <ul className="space-y-2 text-sm text-dark/70">
                  <li>• {product.details?.material || '100% Pure Cotton'}</li>
                  <li>• {product.details?.craft || 'Handmade Block Print'}</li>
                  <li>• {product.details?.fabric || 'Soft & Breathable Fabric'}</li>
                  <li>• {product.details?.fit || 'Relaxed Fit'}</li>
                  <li>• {product.details?.origin || 'Ethically Handmade in India'}</li>
                </ul>
              )}
              {activeTab === 'care' && (
                <ul className="space-y-2 text-sm text-dark/70">
                  {(product.careInstructions || ['Hand Wash Recommended', 'Mild Detergent Only', 'Do Not Bleach', 'Dry in Shade']).map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              )}
              {activeTab === 'shipping' && (
                <ul className="space-y-2 text-sm text-dark/70">
                  <li>• Worldwide Shipping Available</li>
                  <li>• Express Shipping Available</li>
                  <li>• Processing Time: {product.shippingInfo?.processingDays || '1-3 Business Days'}</li>
                </ul>
              )}
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="section-title">You May Also Like</h2>
            <p className="section-subtitle">Curated for you</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
