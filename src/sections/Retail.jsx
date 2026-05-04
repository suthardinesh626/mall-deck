import { motion } from 'framer-motion';
import './Retail.css';

const TENANTS = [
  'Apple', 'Nike', 'Lego', 'H&M', 'Zara', 'American Girl', 'Nordstrom', 'Macy\'s', 'Forever 21', 'Coach',
  'Apple', 'Nike', 'Lego', 'H&M', 'Zara', 'American Girl', 'Nordstrom', 'Macy\'s', 'Forever 21', 'Coach'
];

export default function Retail() {
  return (
    <section id="retail" className="section retail">
      <div className="retail__header section-inner">
        <motion.span 
          className="gold-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          The Retail Mix
        </motion.span>
        <motion.h2 
          className="display-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Your Store, <span className="text-gold">Their Stage.</span>
        </motion.h2>
      </div>

      <motion.div 
        className="retail__marquee-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="retail__marquee">
          {TENANTS.map((tenant, i) => (
            <span key={i} className="retail__marquee-item">{tenant}</span>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="retail__scroll-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="retail__scroll-track">
          
          <div className="retail__card glass-panel">
            <h3 className="retail__card-title text-gold">520+ STORES</h3>
            <p className="retail__card-body">
              An unparalleled retail density spanning three floors, creating a true shopping destination rather than a quick stop.
            </p>
          </div>

          <div className="retail__card glass-panel">
            <h3 className="retail__card-title text-gold">ANCHOR TENANTS</h3>
            <p className="retail__card-body">
              Anchored by industry leaders like Nordstrom and Macy's, driving consistent high-volume foot traffic to every wing.
            </p>
          </div>

          <div className="retail__card glass-panel">
            <h3 className="retail__card-title text-gold">POP-UP PROGRAM</h3>
            <p className="retail__card-body">
              Test markets and launch products with flexible 30-day to 6-month leases in high-traffic zones near theme park entrances.
            </p>
          </div>

          <div className="retail__card glass-panel">
            <h3 className="retail__card-title text-gold">FLAGSHIP OPPORTUNITY</h3>
            <p className="retail__card-body">
              Command maximum attention with expansion wings and premium entry-level leasing tailored for flagship statements.
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
