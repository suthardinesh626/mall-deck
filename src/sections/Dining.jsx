import { motion } from 'framer-motion';
import './Dining.css';

const CATEGORIES = [
  'Fast Casual', 'Fine Dining', 'Celebrity Chef', 'Food Hall', 'Late Night', 'Family'
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

export default function Dining({ setCurrentSlide }) {
  return (
    <section id="dining" className="section dining">
      <div className="section-inner dining__layout">

        {/* ── Left: Image with reveal animation ── */}
        <motion.div
          className="dining__image-col"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="dining__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
              alt="Fine dining experience"
              className="dining__image"
              loading="lazy"
            />
            <div className="dining__image-overlay" aria-hidden="true" />
          </div>
        </motion.div>

        {/* ── Right: Content staggered in ── */}
        <div className="dining__content-col">
          <motion.span className="gold-label" {...fadeUp(0.1)}>
            The Culinary Destination
          </motion.span>

          <motion.h2 className="dining__headline" {...fadeUp(0.25)}>
            Dining That Keeps <br />
            <span className="text-gold">Them Here Longer.</span>
          </motion.h2>

          <motion.p className="body-lg" {...fadeUp(0.4)}>
            With over 50 options ranging from celebrity chef concepts to the newly
            renovated North Garden food court, dining is a primary driver of
            visitation—not just an afterthought.
          </motion.p>

          <motion.div className="dining__stats-highlight glass-card" {...fadeUp(0.55)}>
            <span className="dining__stat-percent">40%</span>
            <span className="dining__stat-desc">longer dwell time when visitors dine on-site.</span>
          </motion.div>

          <motion.div className="dining__categories" {...fadeUp(0.7)}>
            {CATEGORIES.map((cat, i) => (
              <motion.span
                key={cat}
                className="dining__category-pill"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.75 + i * 0.07 }}
                whileHover={{ scale: 1.08, y: -2 }}
              >
                {cat}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
