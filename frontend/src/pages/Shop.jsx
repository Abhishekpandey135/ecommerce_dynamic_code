import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/common/SEO';
import ProductCard from '../components/products/ProductCard';
import api from '../utils/api';
import { pageSEO } from '../utils/seo';

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filters = {
    category: searchParams.get('category') || '',
    collection: searchParams.get('collection') || '',
    subcategory: searchParams.get('subcategory') || '',
    sort: searchParams.get('sort') || 'newest',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
    page: searchParams.get('page') || '1',
  };

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });

    api.get(`/products?${params}`)
      .then(({ data }) => {
        setProducts(data.products);
        setPagination(data.pagination);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== 'page') params.delete('page');
    setSearchParams(params);
  };

  return (
    <>
      <SEO {...pageSEO.shop} />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-6 sm:mb-12">
          <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-dark mb-2">Shop Collection</h1>
          <p className="font-cormorant text-base sm:text-lg text-primary tracking-widest uppercase">
            Ethnic Wear · Divine Beauty
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Mobile filter sheet */}
          {filtersOpen && (
            <div
              className="lg:hidden fixed inset-0 z-50 bg-dark/40"
              onClick={() => setFiltersOpen(false)}
              aria-hidden
            />
          )}
          <aside
            className={`
              lg:w-64 flex-shrink-0
              ${filtersOpen
                ? 'fixed inset-x-0 bottom-0 z-50 max-h-[75vh] overflow-y-auto bg-white rounded-t-2xl shadow-luxury-lg pb-8 lg:static lg:max-h-none lg:rounded-none lg:shadow-none lg:bg-transparent lg:pb-0'
                : 'hidden lg:block'}
            `}
          >
            <div className="lg:hidden sticky top-0 bg-white px-4 pt-4 pb-2 flex items-center justify-between border-b border-secondary/30">
              <h3 className="font-playfair text-lg">Filters</h3>
              <button type="button" onClick={() => setFiltersOpen(false)} className="text-sm text-primary py-2 px-3">
                Done
              </button>
            </div>
            <div className="card-luxury p-5 sm:p-6 space-y-6 lg:sticky lg:top-24 border-0 lg:border shadow-none lg:shadow-luxury rounded-none lg:rounded-sm">
              <div>
                <h3 className="font-playfair text-lg mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => updateFilter('category', '')}
                    className={`block text-sm w-full text-left py-2.5 ${!filters.category ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      type="button"
                      key={cat._id}
                      onClick={() => {
                        updateFilter('category', cat._id);
                        updateFilter('subcategory', '');
                      }}
                      className={`block text-sm w-full text-left py-2.5 ${filters.category === cat._id ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {filters.category && (
                <div>
                  <h3 className="font-playfair text-lg mb-3">Subcategory</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => updateFilter('subcategory', '')}
                      className={`block text-sm w-full text-left py-1 ${!filters.subcategory ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
                    >
                      All
                    </button>
                    {(categories.find((c) => c._id === filters.category)?.subcategories || []).map((sub) => (
                      <button
                        key={sub.slug || sub.name}
                        onClick={() => updateFilter('subcategory', sub.name)}
                        className={`block text-sm w-full text-left py-1 ${filters.subcategory === sub.name ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-playfair text-lg mb-3">Price Range</h3>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => updateFilter('minPrice', e.target.value)}
                    className="input-luxury text-sm py-2"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => updateFilter('maxPrice', e.target.value)}
                    className="input-luxury text-sm py-2"
                  />
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-4 sm:mb-8 sticky top-14 sm:top-16 lg:top-20 z-20 bg-background/95 backdrop-blur-sm py-2 -mx-1 px-1">
              <button
                type="button"
                className="lg:hidden btn-outline !min-h-[40px] text-[10px] !py-2 !px-3"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                Filters
              </button>
              <p className="text-xs sm:text-sm text-dark/60 flex-1 text-center lg:text-left">{pagination.total} products</p>
              <select
                value={filters.sort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="input-luxury !w-auto !min-h-[40px] !py-2 text-xs sm:text-sm max-w-[140px] sm:max-w-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="skeleton aspect-[3/4]" />
                ))}
              </div>
            ) : products.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 sm:py-20">
                <p className="font-cormorant text-lg sm:text-xl text-dark/60">No products found</p>
              </div>
            )}

            {pagination.pages > 1 && (
              <div className="flex justify-center flex-wrap gap-2 mt-8 sm:mt-12">
                {[...Array(pagination.pages)].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => updateFilter('page', String(i + 1))}
                    className={`min-w-[40px] min-h-[40px] text-sm ${pagination.page === i + 1 ? 'bg-primary text-white' : 'border border-secondary hover:border-primary'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;
