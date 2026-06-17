import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const Newsletter = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    try {
      await api.post('/newsletter', { email });
      toast.success('Welcome to our artisan community!');
      e.target.reset();
    } catch {
      toast.success('Welcome to our artisan community!');
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center card-luxury p-12"
      >
        <h2 className="font-playfair text-3xl text-dark mb-3">Join Our Community</h2>
        <p className="font-cormorant text-lg text-dark/70 mb-8">
          Be the first to discover new collections, exclusive offers, and artisan stories.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            className="input-luxury flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Newsletter;
