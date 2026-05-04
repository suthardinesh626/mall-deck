import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Utensils, Music, Calendar, Building, Sparkles, Map } from 'lucide-react';
import './Hub.css';

const sections = [
  { index: 2, icon: Map, label: 'Why MOA', desc: 'The Destination', story: 'Discover the scale', chapter: 'I' },
  { index: 5, icon: ShoppingBag, label: 'Retail', desc: 'World-class shopping', story: 'Feel the energy', chapter: 'II' },
  { index: 6, icon: Utensils, label: 'Dining', desc: 'Culinary experiences', story: 'Taste the experience', chapter: 'III' },
  { index: 8, icon: Music, label: 'Entertainment', desc: 'Thrilling attractions', story: 'Live the moment', chapter: 'IV' },
  { index: 9, icon: Calendar, label: 'Events', desc: 'Unforgettable moments', story: 'Command the stage', chapter: 'V' },
  { index: 13, icon: Sparkles, label: 'Sponsorship', desc: 'Brand amplification', story: 'Own the audience', chapter: 'VI' },
  { index: 16, icon: Building, label: 'Leasing', desc: 'Join the ecosystem', story: 'See the opportunity', chapter: 'VII' },
];

export default function Hub({ setCurrentSlide }) {

  const handleMouseMove = useCallback((e) => {
    const card = e.currentTarget;
    const glow = card.querySelector('.hub-card-glow');
    if (!glow) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(201,168,76,0.15), transparent 60%)`;
    glow.style.opacity = '1';
  }, []);

  const handleMouseLeave = useCallback((e) => {
    const glow = e.currentTarget.querySelector('.hub-card-glow');
    if (glow) glow.style.opacity = '0';
  }, []);

  return (
    <div className="hub-container">
      <div className="hub-background">
        <div className="hub-gradient-mesh" />
      </div>

      <div className="hub-content">
        <div className="hub-header">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            MALL OF AMERICA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Your journey through America's greatest destination.
            <br />
            <span style={{ opacity: 0.5, fontSize: '0.9em' }}>Select a chapter to explore.</span>
          </motion.p>
        </div>

        <div className="hub-grid">
          {sections.map((section, idx) => (
            <motion.div
              key={section.label}
              className="hub-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * idx, ease: "easeOut" }}
              onClick={() => setCurrentSlide(section.index)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="hub-card-glow" />
              <span className="hub-card-chapter">{section.chapter}</span>
              <section.icon size={28} className="hub-card-icon" />
              <h3>{section.label}</h3>
              <p>{section.desc}</p>
              <span className="hub-card-story">{section.story} →</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
