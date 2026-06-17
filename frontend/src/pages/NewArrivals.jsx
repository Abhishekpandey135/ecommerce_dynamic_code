import ProductCollection from './ProductCollection';
import { pageSEO } from '../utils/seo';

const NewArrivals = () => (
  <ProductCollection
    title="New Arrivals"
    subtitle="Fresh from our artisans"
    seo={pageSEO.newArrivals}
    queryParams={{ new: 'true', sort: 'newest' }}
  />
);

export default NewArrivals;
