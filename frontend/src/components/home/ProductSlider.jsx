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
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-2">
          <div>
            <h2 className="section-title !mb-0">{title}</h2>
            {subtitle && <p className="section-subtitle !mb-0 mt-2">{subtitle}</p>}
          </div>
          {viewAllPath && (
            <Link to={viewAllPath} className="text-sm tracking-widest uppercase text-primary hover:text-gold transition-colors text-center sm:text-right">
              View All
            </Link>
          )}
        </div>
        <div className="mb-8" />

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1.2}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="!pb-12"
        >
          {products.map((product, i) => (
            <SwiperSlide key={product._id || i}>
              <ProductCard product={product} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ProductSlider;
