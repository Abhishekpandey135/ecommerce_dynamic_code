import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ProductCard from '../products/ProductCard';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const viewAllPaths = {
  'Best Sellers': '/best-sellers',
  'New Arrivals': '/new-arrivals',
  'Trending Now': '/shop?sort=popular',
};

const ProductSlider = ({ title, subtitle, products = [] }) => {
  if (!products.length) return null;
  const viewAllPath = viewAllPaths[title];

  return (
    <section className="py-10 sm:py-16 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-3 mb-4 sm:mb-8">
          <div className="min-w-0">
            <h2 className="section-title !mb-0 !text-left">{title}</h2>
            {subtitle && (
              <p className="section-subtitle !mb-0 !text-left mt-1 sm:mt-2 text-sm sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
          {viewAllPath && (
            <Link
              to={viewAllPath}
              className="flex-shrink-0 text-[10px] sm:text-sm tracking-widest uppercase text-primary hover:text-gold transition-colors py-2"
            >
              View All
            </Link>
          )}
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={12}
          slidesPerView={2.15}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            480: { slidesPerView: 2.3, spaceBetween: 14 },
            640: { slidesPerView: 2.5, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 24 },
          }}
          className="!pb-10 product-slider"
        >
          {products.map((product, i) => (
            <SwiperSlide key={product._id || i} className="h-auto">
              <ProductCard product={product} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ProductSlider;
