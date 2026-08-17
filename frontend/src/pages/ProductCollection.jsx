import { useEffect, useState } from 'react';
import SEO from '../components/common/SEO';
import ProductCard from '../components/products/ProductCard';
import api from '../utils/api';

const ProductCollection = ({ title, subtitle, seo, queryParams = {} }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ ...queryParams, page: String(page), limit: '12' });

    api.get(`/products?${params}`)
      .then(({ data }) => {
        setProducts(data.products);
        setPagination(data.pagination);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [page, JSON.stringify(queryParams)]);

  return (
    <>
      <SEO {...seo} />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-6 sm:mb-12">
          <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-dark mb-2">{title}</h1>
          {subtitle && (
            <p className="font-cormorant text-base sm:text-lg text-primary tracking-widest uppercase">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <p className="text-xs sm:text-sm text-dark/60">{pagination.total} products</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton aspect-[3/4]" />
            ))}
          </div>
        ) : products.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20">
            <p className="font-cormorant text-lg sm:text-xl text-dark/60">No products found yet. Check back soon!</p>
          </div>
        )}

        {pagination.pages > 1 && (
          <div className="flex justify-center flex-wrap gap-2 mt-8 sm:mt-12">
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`min-w-[40px] min-h-[40px] text-sm ${pagination.page === i + 1 ? 'bg-primary text-white' : 'border border-secondary hover:border-primary'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ProductCollection;
