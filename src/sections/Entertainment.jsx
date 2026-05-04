import { motion } from 'framer-motion';
import CTAButton from '../components/CTAButton';
import './Entertainment.css';

const ATTRACTIONS = [
  {
    title: 'Nickelodeon Universe',
    stats: "7 Acres · 27 Rides · World's Largest Indoor Coaster",
    desc: 'The center of the mall and the heart of the action.',
    color: 'var(--color-brand-orange, #ff6a00)',
    icon: '🎢'
  },
  {
    title: 'SEA LIFE Aquarium',
    stats: '10,000+ Sea Creatures · Interactive Exhibits',
    desc: 'A 300-foot ocean tunnel right under the mall.',
    color: 'var(--color-brand-blue, #00a8e1)',
    icon: '🦈'
  },
  {
    title: 'FlyOver America',
    stats: '360° Flight Simulation · 40-Min Experience',
    desc: 'Soar above iconic landscapes with wind and sensory effects.',
    color: 'var(--color-brand-teal, #00d2ff)',
    icon: '✈️'
  },
  {
    title: 'Crayola Experience',
    stats: '26 Hands-On Activities · Family Destination',
    desc: 'A vibrant, interactive playground for creativity.',
    color: 'var(--color-brand-yellow, #ffc107)',
    icon: '🖍️'
  },
  {
    title: 'Entertainment District',
    stats: 'Cinema · Bowling · Escape Rooms · Mini Golf',
    desc: 'Late-night activities that keep the energy high after shopping.',
    color: 'var(--color-brand-purple, #9c27b0)',
    icon: '🎳'
  }
];

export default function Entertainment({ setCurrentSlide }) {
  return (
    <section id="entertainment" className="section ent">

      {/* Animated background lights */}
      <div className="ent__lights" aria-hidden="true">
        <div className="ent__light ent__light--1" />
        <div className="ent__light ent__light--2" />
        <div className="ent__light ent__light--3" />
      </div>

      <div className="section-inner ent__inner">

        {/* ── Headline ── */}
        <motion.div
          className="ent__header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="gold-label">Pure Experience</span>
          <h2 className="ent__headline">
            The Only Mall With <br />
            <span className="text-gold">A Theme Park Inside.</span>
          </h2>
        </motion.div>

        {/* ── Attraction Cards: staggered slide-in ── */}
        <motion.div
          className="ent__scroll-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="ent__scroll-track" role="list">
            {ATTRACTIONS.map((attr, i) => (
              <motion.div
                key={i}
                className="ent__card"
                role="listitem"
                style={{ '--accent': attr.color }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -6, scale: 1.03 }}
              >
                <div className="ent__card-glow" aria-hidden="true" />
                <div className="ent__card-top">
                  <motion.span
                    className="ent__card-icon"
                    aria-hidden="true"
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 + i * 0.5 }}
                  >
                    {attr.icon}
                  </motion.span>
                  <h3 className="ent__card-title">{attr.title}</h3>
                </div>
                <div className="ent__card-bottom">
                  <span className="ent__card-stats">{attr.stats}</span>
                  <p className="ent__card-desc">{attr.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── CTA ── */}
      <motion.div
        className="section-inner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div className="ent__cta-container">
          <h3 className="ent__cta-headline">Become the destination your audience can't stop talking about.</h3>
          <CTAButton variant="outline" className="ent__cta-btn" onClick={() => setCurrentSlide && setCurrentSlide(14)}>
            Sponsorship Inquiry
          </CTAButton>
        </div>
      </motion.div>

    </section>
  );
}
