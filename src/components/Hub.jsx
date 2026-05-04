import { motion } from 'framer-motion';
import { ShoppingBag, Utensils, Music, Calendar, Building, Sparkles, Map } from 'lucide-react';
import './Hub.css';

const sections = [
  { index: 2, icon: Map, label: 'Why MOA', desc: 'The Destination' },
  { index: 4, icon: ShoppingBag, label: 'Retail', desc: 'World-class shopping' },
  { index: 5, icon: Utensils, label: 'Dining', desc: 'Culinary experiences' },
  { index: 6, icon: Music, label: 'Entertainment', desc: 'Thrilling attractions' },
  { index: 7, icon: Calendar, label: 'Events', desc: 'Unforgettable moments' },
  { index: 10, icon: Sparkles, label: 'Sponsorship', desc: 'Brand amplification' },
  { index: 12, icon: Building, label: 'Leasing', desc: 'Join the ecosystem' },
];

export default function Hub({ setCurrentSlide }) {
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
            Explore the ecosystem. Select a category to discover opportunities.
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
            >
              <div className="hub-card-glow" />
              <section.icon size={32} className="hub-card-icon" />
              <h3>{section.label}</h3>
              <p>{section.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
