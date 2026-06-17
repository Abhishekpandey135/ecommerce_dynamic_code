import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(248,242,235,0.85) 0%, rgba(248,242,235,0.6) 50%, rgba(248,242,235,0.3) 100%), url('https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80')`,
        }}
      />
      <div className="absolute top-20 left-10 w-32 h-32 opacity-10 animate-float">
        <img src="/logo.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cormorant text-primary text-lg tracking-[0.3em] uppercase mb-4">
            Luxury Bohemian
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-dark leading-tight mb-6">
            Handcrafted<br />
            <span className="text-gold italic">With Soul</span>
          </h1>
          <p className="font-cormorant text-xl text-dark/70 mb-8 max-w-md leading-relaxed">
            Discover artisanal indian block print from the heart of Jaipur. 
            Boho clothing, cotton kaftans, resort wear, beachwear, and handmade home decor — 
            each piece tells a story of heritage, craftsmanship, and timeless elegance.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop" className="btn-primary">Shop Collection</Link>
            <Link to="/about" className="btn-outline">Our Story</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gold/10 rounded-full blur-2xl" />
            <img
              src="/logo.png"
              alt="BohoBlockPrinted"
              className="relative w-80 h-auto drop-shadow-2xl animate-float"
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest uppercase text-dark/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-primary"
        />
      </div>
    </section>
  );
};

export default Hero;
