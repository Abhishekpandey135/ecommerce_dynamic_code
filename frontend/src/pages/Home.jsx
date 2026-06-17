import { useEffect, useState } from 'react';
import SEO from '../components/common/SEO';
import Hero from '../components/home/Hero';
import FeaturedCollections from '../components/home/FeaturedCollections';
import ProductSlider from '../components/home/ProductSlider';
import CustomerReviews from '../components/home/CustomerReviews';
import InstagramGallery from '../components/home/InstagramGallery';
import Newsletter from '../components/home/Newsletter';
import api from '../utils/api';

const fallbackProducts = [
  { _id: '1', title: 'Jaipur Sunset Kaftan', slug: 'jaipur-sunset-kaftan', price: 3499, compareAtPrice: 4499, subcategory: 'Kaftans', isNewArrival: true, images: [{ url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80' }] },
  { _id: '2', title: 'Earth Tone Maxi Dress', slug: 'earth-tone-maxi-dress', price: 4299, compareAtPrice: 5299, subcategory: 'Maxi Dresses', isTrending: true, images: [{ url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80' }] },
  { _id: '3', title: 'Boho Block Print Duvet', slug: 'boho-block-print-duvet', price: 5999, compareAtPrice: 7499, subcategory: 'Duvet Covers', images: [{ url: 'https://images.unsplash.com/photo-1616046229475-7d4f2e6e2f3e?w=600&q=80' }] },
  { _id: '4', title: 'Resort Beach Cover Up', slug: 'resort-beach-cover-up', price: 2799, compareAtPrice: 3499, subcategory: 'Beach Cover Ups', images: [{ url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80' }] },
];

const Home = () => {
  const [products, setProducts] = useState({ featured: [], bestSellers: [], newArrivals: [], trending: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/featured')
      .then(({ data }) => setProducts(data))
      .catch(() => setProducts({
        featured: fallbackProducts,
        bestSellers: fallbackProducts,
        newArrivals: fallbackProducts,
        trending: fallbackProducts,
      }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEO
        title="BohoBlockPrinted - Luxury Handcrafted Block Print Clothing & Home Decor"
        description="Discover luxury bohemian block print clothing, cotton kaftans, resort wear, and handmade home decor. Ethically crafted in India. Handcrafted With Soul."
        url="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'BohoBlockPrinted',
          url: 'https://bohoblockprinted.com',
          description: 'Luxury handcrafted block print clothing and home decor',
        }}
      />
      <Hero />
      <FeaturedCollections />
      {!loading && (
        <>
          <ProductSlider title="Trending Now" subtitle="Most loved this season" products={products.trending?.length ? products.trending : fallbackProducts} />
          <ProductSlider title="Best Sellers" subtitle="Customer favorites" products={products.bestSellers?.length ? products.bestSellers : fallbackProducts} />
          <ProductSlider title="New Arrivals" subtitle="Fresh from our artisans" products={products.newArrivals?.length ? products.newArrivals : fallbackProducts} />
        </>
      )}
      <CustomerReviews />
      <InstagramGallery />
      <Newsletter />
    </>
  );
};

export default Home;
