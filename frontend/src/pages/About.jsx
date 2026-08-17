import SEO from '../components/common/SEO';
import { pageSEO } from '../utils/seo';
import { motion } from 'framer-motion';

const About = () => (
  <>
    <SEO {...pageSEO.about} />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <img src="/logo.png" alt="Maa Durga Collection" className="h-32 mx-auto mb-8" />
        <h1 className="font-playfair text-4xl md:text-5xl text-dark mb-4">Our Story</h1>
        <p className="font-cormorant text-xl text-primary tracking-widest uppercase">Ethnic Wear · Divine Beauty</p>
      </motion.div>

      <div className="space-y-8 font-cormorant text-lg text-dark/80 leading-relaxed">
        <p>
          Maa Durga Collection was born from a deep devotion to traditional Indian ethnic wear —
          clothing that honors heritage, femininity, and divine beauty. Each piece we create
          carries the spirit of celebration, blending timeless craftsmanship with contemporary elegance.
        </p>
        <p>
          Our journey began with a simple vision: to bring premium ethnic wear to women who
          seek grace in every occasion. From festive ensembles to everyday ethnic fashion,
          every product is a testament to quality, tradition, and mindful style.
        </p>
        <p>
          Whether you&apos;re dressing for a festival, wedding, or everyday elegance,
          Maa Durga Collection offers pieces that celebrate heritage craftsmanship and
          contemporary ethnic style.
        </p>
        <p>
          We work with skilled artisans, ensuring fair practices and preserving traditional
          craftsmanship. When you choose Maa Durga Collection, you&apos;re not just buying a product —
          you&apos;re embracing a way of life that values beauty, devotion, and quality.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {[
          { title: 'Heritage Craft', desc: 'Traditional techniques and timeless designs' },
          { title: 'Ethical Making', desc: 'Fair wages and sustainable practices' },
          { title: 'Premium Quality', desc: 'Fine fabrics, hand-finished details' },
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
