import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './Simulator.css';

export default function Simulator() {
  const [footprint, setFootprint] = useState(10);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showPitch, setShowPitch] = useState(false);

  // Calculate impressions (e.g. 10 -> ~1.7M, 100 -> ~16M)
  const calculateImpressions = (val) => {
    return Math.floor(200000 + (val / 100) * 15800000);
  };

  const impressions = calculateImpressions(footprint);

  const handleSliderChange = (e) => {
    setFootprint(e.target.value);
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  useEffect(() => {
    if (hasInteracted && !showPitch) {
      const timer = setTimeout(() => {
        setShowPitch(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [hasInteracted, showPitch]);

  return (
    <div className="simulator-container">
      
      {/* ── 1. The Interactive Tool ── */}
      <div className="simulator-tool glass-panel">
        <h3 className="text-gold" style={{ fontSize: '2rem', margin: '0' }}>Brand Footprint Simulator</h3>
        <p style={{ opacity: 0.8, margin: 0 }}>Adjust your required space to see your projected annual impressions.</p>
        
        <div className="simulator-slider-wrapper">
          <input 
            type="range" 
            min="1" 
            max="100" 
            value={footprint}
            onChange={handleSliderChange}
            className="simulator-slider"
          />
          <div className="simulator-labels">
            <span>Pop-Up Kiosk</span>
            <span>Flagship Store</span>
          </div>
        </div>

        <div className="simulator-results">
          <span className="simulator-results-label">Projected Annual Impressions</span>
          <motion.div 
            className="simulator-results-number"
            key={impressions}
            initial={{ scale: 1.05, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {impressions.toLocaleString('en-US')}
          </motion.div>
        </div>

        {/* Heatmap Visualization */}
        <div className="simulator-heatmap">
           {Array.from({ length: 20 }).map((_, i) => {
             const threshold = (i + 1) * 5;
             const isActive = footprint >= threshold;
             return (
               <div 
                 key={i} 
                 className={`heatmap-bar ${isActive ? 'active' : ''}`}
                 style={{ 
                   height: `${20 + (i * 4)}%`,
                   opacity: isActive ? 1 : 0.2,
                   background: isActive ? `hsl(${45 - (i * 1.5)}, 80%, 50%)` : '#333'
                 }}
               />
             )
           })}
        </div>
      </div>

      {/* ── 2. The Pitch Overlay ── */}
      <AnimatePresence>
        {showPitch && (
          <motion.div 
            className="pitch-overlay glass-panel"
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <button className="pitch-close" onClick={() => setShowPitch(false)}>
              <X size={20} />
            </button>
            <h3 className="pitch-title">Why this matters.</h3>
            <p className="pitch-copy">
              You aren't buying space. You are plugging into an ecosystem of 40 million highly engaged consumers. 
            </p>
            <p className="pitch-highlight">
              This is why brands launch here.<br/>
              This is why you need to be here.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
