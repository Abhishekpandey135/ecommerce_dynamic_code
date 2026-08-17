import { motion } from 'framer-motion';

const images = [
  'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&q=80',
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
  'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80',
];

const InstagramGallery = () => {
  return (
    <section className="py-10 sm:py-20 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="section-title">Follow Our Journey</h2>
        <p className="section-subtitle">@maadurgacollection</p>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-1.5 sm:gap-2">
          {images.map((img, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="aspect-square overflow-hidden group"
            >
              <img
                src={img}
                alt={`Instagram ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;
