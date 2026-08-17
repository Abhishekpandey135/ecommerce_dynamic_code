import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const reviews = [
  { name: 'Priya S.', location: 'Mumbai', rating: 5, text: 'The quality of the block print is exceptional. Every piece feels like a work of art. Absolutely in love with my kaftan!' },
  { name: 'Sarah M.', location: 'London', rating: 5, text: 'Beautiful craftsmanship and the fabric is so soft. Fast international shipping too. Will definitely order again.' },
  { name: 'Ananya R.', location: 'Delhi', rating: 5, text: 'The duvet cover transformed my bedroom. The earthy tones and intricate patterns are simply stunning.' },
  { name: 'Emma L.', location: 'New York', rating: 4, text: 'Gorgeous resort wear collection. Perfect for my beach vacation. The attention to detail is remarkable.' },
];

const CustomerReviews = () => {
  return (
    <section className="py-10 sm:py-20 px-3 sm:px-6 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">Stories from our community</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.08, 0.3) }}
              className="card-luxury p-4 sm:p-6"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <FiStar
                    key={j}
                    size={14}
                    className={j < review.rating ? 'text-gold fill-gold' : 'text-secondary'}
                  />
                ))}
              </div>
              <p className="font-cormorant text-dark/80 italic leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <p className="font-poppins text-sm font-medium">{review.name}</p>
                <p className="text-xs text-dark/50">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
