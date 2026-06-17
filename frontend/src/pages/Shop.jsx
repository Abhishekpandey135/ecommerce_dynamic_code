import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/common/SEO';
import ProductCard from '../components/products/ProductCard';
import api from '../utils/api';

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
      <SEO title="Shop" description="Browse our luxury handcrafted block print collection. Cotton kaftans, resort wear, home decor and more." url="/shop" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl md:text-5xl text-dark mb-2">Shop Collection</h1>
          <p className="font-cormorant text-lg text-primary tracking-widest uppercase">
            Handcrafted With Soul
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="card-luxury p-6 space-y-6 sticky top-24">
              <div>
                <h3 className="font-playfair text-lg mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => updateFilter('category', '')}
                    className={`block text-sm w-full text-left py-1 ${!filters.category ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => {
                        updateFilter('category', cat._id);
                        updateFilter('subcategory', '');
                      }}
                      className={`block text-sm w-full text-left py-1 ${filters.category === cat._id ? 'text-primary font-medium' : 'text-dark/70 hover:text-primary'}`}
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

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <button
                className="lg:hidden btn-outline text-xs py-2 px-4"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                {filtersOpen ? 'Hide Filters' : 'Show Filters'}
              </button>
              <p className="text-sm text-dark/60">{pagination.total} products</p>
              <select
                value={filters.sort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="input-luxury w-auto text-sm py-2"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="skeleton aspect-[3/4]" />
                ))}
              </div>
            ) : products.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="font-cormorant text-xl text-dark/60">No products found</p>
              </div>
            )}

            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {[...Array(pagination.pages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => updateFilter('page', String(i + 1))}
                    className={`w-10 h-10 text-sm ${pagination.page === i + 1 ? 'bg-primary text-white' : 'border border-secondary hover:border-primary'}`}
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
