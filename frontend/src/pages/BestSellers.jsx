import ProductCollection from './ProductCollection';
import { pageSEO } from '../utils/seo';

const BestSellers = () => (
  <ProductCollection
    title="Best Sellers"
    subtitle="Customer favorites"
    seo={pageSEO.bestSellers}
    queryParams={{ bestseller: 'true', sort: 'popular' }}
  />
);

export default BestSellers;
