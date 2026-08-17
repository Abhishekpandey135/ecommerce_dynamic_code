import { FiGlobe, FiTruck, FiClock } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const highlights = [
  {
    icon: FiGlobe,
    title: 'Worldwide Shipping',
    description: 'We deliver boho clothing and handmade home decor to customers around the globe.',
  },
  {
    icon: FiTruck,
    title: 'Express Shipping Available',
    description: 'Need it sooner? Choose express shipping at checkout for faster delivery.',
  },
  {
    icon: FiClock,
    title: 'Processing Time: 1–3 Business Days',
    description: 'Orders are carefully packed and dispatched within 1–3 business days.',
  },
];

const ShippingInfo = ({ showLink = true, compact = false }) => (
  <section className={compact ? '' : 'bg-background border-y border-secondary/30'}>
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 ${compact ? 'py-6 sm:py-8' : 'py-8 sm:py-12'}`}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {highlights.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex gap-3 sm:gap-4 items-start">
            <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/10 flex items-center justify-center">
              <Icon className="text-gold" size={20} />
            </div>
            <div>
              <h3 className="font-playfair text-base sm:text-lg text-dark mb-0.5 sm:mb-1">{title}</h3>
              <p className="text-xs sm:text-sm text-dark/70 leading-relaxed">{description}</p>
            </div>
          </div>
        ))}
      </div>
      {showLink && (
        <p className="text-center mt-6 sm:mt-8 text-sm text-dark/60">
          <Link to="/shipping-policy" className="text-primary hover:text-gold underline underline-offset-4 transition-colors">
            View full shipping policy
          </Link>
        </p>
      )}
    </div>
  </section>
);

export default ShippingInfo;
