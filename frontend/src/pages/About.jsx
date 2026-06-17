import SEO from '../components/common/SEO';
import { pageSEO } from '../utils/seo';
import { motion } from 'framer-motion';

const About = () => (
  <>
    <SEO {...pageSEO.about} />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <img src="/logo.png" alt="BohoBlockPrinted" className="h-32 mx-auto mb-8" />
        <h1 className="font-playfair text-4xl md:text-5xl text-dark mb-4">Our Story</h1>
        <p className="font-cormorant text-xl text-primary tracking-widest uppercase">Handcrafted With Soul</p>
      </motion.div>

      <div className="space-y-8 font-cormorant text-lg text-dark/80 leading-relaxed">
        <p>
          BohoBlockPrinted was born from a deep love for the ancient art of hand block printing — 
          a craft that has been passed down through generations of artisans in Jaipur, India. 
          Each piece we create carries the soul of this heritage, blending traditional techniques 
          with contemporary bohemian aesthetics.
        </p>
        <p>
          Our journey began with a simple vision: to bring the beauty of indian block print 
          to discerning souls around the world. From luxurious cotton kaftans and quilted jackets 
          to cotton duvet covers and artisanal home decor, every product is a testament to slow 
          fashion, bohemian fashion, and mindful living.
        </p>
        <p>
          Whether you&apos;re dressing for a beach getaway in our resort wear and beachwear, or 
          curating a soulful home with handmade home decor, BohoBlockPrinted offers pieces that 
          celebrate heritage craftsmanship and contemporary boho clothing style.
        </p>
        <p>
          We work directly with skilled artisans, ensuring fair wages and preserving traditional 
          craftsmanship. When you choose BohoBlockPrinted, you&apos;re not just buying a product — 
          you&apos;re supporting a community of makers and embracing a way of life that values 
          quality over quantity, soul over speed.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {[
          { title: 'Heritage Craft', desc: 'Traditional block printing techniques from Jaipur' },
          { title: 'Ethical Making', desc: 'Fair wages and sustainable practices' },
          { title: 'Premium Quality', desc: '100% pure cotton, hand-finished details' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-luxury p-6 text-center"
          >
            <h3 className="font-playfair text-xl text-gold mb-2">{item.title}</h3>
            <p className="text-sm text-dark/70">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </>
);

export default About;
