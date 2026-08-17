import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const collections = [
  { name: 'Summer Collection', slug: 'summer-collection', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80' },
  { name: 'Resort Wear', slug: 'resort-wear', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80' },
  { name: 'Boho Living', slug: 'boho-living', image: 'https://images.unsplash.com/photo-1616046229475-7d4f2e6e2f3e?w=600&q=80' },
  { name: 'Jaipur Block Print', slug: 'jaipur-block-print', image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80' },
  { name: 'Earth Tone Collection', slug: 'earth-tone-collection', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80' },
  { name: 'Artisan Collection', slug: 'artisan-collection', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80' },
  { name: 'Vintage Collection', slug: 'vintage-collection', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80' },
];

const FeaturedCollections = () => {
  return (
    <section className="py-10 sm:py-20 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Featured Collections</h2>
        <p className="section-subtitle">Curated for the discerning soul</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.06, 0.3) }}
            >
              <Link
                to={`/shop?collection=${col.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden rounded-sm"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6">
                  <h3 className="font-playfair text-white text-sm sm:text-lg md:text-xl group-hover:text-gold transition-colors leading-snug">
                    {col.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
