import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[75vh] lg:min-h-[85vh] flex items-end sm:items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(248,242,235,0.95) 0%, rgba(248,242,235,0.75) 45%, rgba(248,242,235,0.35) 100%), url('https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80')`,
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center sm:text-left"
        >
          {/* Brand-first on mobile */}
          <img
            src="/logo.png"
            alt="Maa Durga Collection"
            className="h-20 sm:h-24 w-auto mx-auto sm:mx-0 mb-4 sm:mb-5 object-contain drop-shadow-lg lg:hidden"
          />
          <p className="font-cormorant text-primary text-sm sm:text-lg tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-4">
            Maa Durga Collection
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-dark leading-[1.15] mb-3 sm:mb-6">
            Ethnic Wear<br />
            <span className="text-gold italic">Divine Beauty</span>
          </h1>
          <p className="font-cormorant text-base sm:text-xl text-dark/70 mb-6 sm:mb-8 max-w-md mx-auto sm:mx-0 leading-relaxed">
            Premium ethnic wear crafted with devotion.
            Traditional pieces for festivities and everyday elegance.
          </p>
          <div className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4 justify-center sm:justify-start">
            <Link to="/shop" className="btn-primary w-full sm:w-auto">Shop Collection</Link>
            <Link to="/about" className="btn-outline w-full sm:w-auto">Our Story</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gold/10 rounded-full blur-2xl" />
            <img
              src="/logo.png"
              alt="Maa Durga Collection"
              className="relative w-80 h-auto drop-shadow-2xl animate-float"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
