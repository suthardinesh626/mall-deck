import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './Simulator.css';

const BRAND_CATEGORIES = [
  { label: 'Fashion & Apparel', multiplier: 1.0 },
  { label: 'Food & Beverage', multiplier: 1.3 },
  { label: 'Technology & Electronics', multiplier: 0.85 },
  { label: 'Entertainment & Leisure', multiplier: 1.15 },
  { label: 'Luxury & Premium', multiplier: 0.7 },
];

// Industry avg conversion: ~2.5% of impressions → foot traffic, ~8% of foot traffic → purchase
const AVG_TRANSACTION = 68;
const CONVERSION_RATE = 0.025;
const PURCHASE_RATE = 0.08;

export default function Simulator() {
  const [footprint, setFootprint] = useState(10);
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showPitch, setShowPitch] = useState(false);

  const multiplier = BRAND_CATEGORIES[categoryIdx].multiplier;
  const baseImpressions = Math.floor(200000 + (footprint / 100) * 15800000);
  const impressions = Math.floor(baseImpressions * multiplier);
  const footTraffic = Math.floor(impressions * CONVERSION_RATE);
  const revenue = Math.floor(footTraffic * PURCHASE_RATE * AVG_TRANSACTION);

  const handleSliderChange = (e) => {
    setFootprint(Number(e.target.value));
    if (!hasInteracted) setHasInteracted(true);
  };

  const handleCategoryChange = (e) => {
    setCategoryIdx(Number(e.target.value));
    if (!hasInteracted) setHasInteracted(true);
  };

  useEffect(() => {
    if (hasInteracted && !showPitch) {
      const timer = setTimeout(() => setShowPitch(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [hasInteracted, showPitch]);

  return (
    <div className="simulator-container">

      {/* ── The Interactive Tool ── */}
      <div className="simulator-tool glass-panel">
        <h3 className="text-gold" style={{ fontSize: '1.8rem', margin: 0 }}>Brand Footprint Simulator</h3>
        <p style={{ opacity: 0.7, margin: 0, fontSize: '0.95rem' }}>
          Select your category and adjust your space to see projected impact.
        </p>

        {/* Brand category dropdown */}
        <div className="simulator-category">
          <label className="simulator-category-label">Brand Category</label>
          <select
            className="simulator-select"
            value={categoryIdx}
            onChange={handleCategoryChange}
          >
            {BRAND_CATEGORIES.map((cat, i) => (
              <option key={cat.label} value={i}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Space slider */}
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

        {/* Results */}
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

        {/* Revenue estimate */}
        <div className="simulator-revenue">
          <span className="simulator-revenue-label">Estimated Revenue Potential</span>
          <motion.div
            className="simulator-revenue-number"
            key={revenue}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
          >
            ${revenue.toLocaleString('en-US')}
            <span className="simulator-revenue-suffix">/year</span>
          </motion.div>
          <span className="simulator-revenue-note">
            Based on industry avg. conversion rates
          </span>
        </div>

        {/* Heatmap */}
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
            );
          })}
        </div>
      </div>

      {/* ── Pitch Overlay ── */}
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
            <p className="pitch-stat">
              Brands at MOA see <strong>3.2×</strong> the foot traffic of the average U.S. mall.
            </p>
            <p className="pitch-highlight">
              This is why brands launch here.<br/>
              This is why you need to be here.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── "Why this earns the reaction" annotation ── */}
      <div className="simulator-annotation">
        <span className="simulator-annotation-label">Why this interaction earns "I need to be here"</span>
        <p className="simulator-annotation-text">
          This simulator turns passive viewing into personal investment. The moment a prospect
          selects their brand category and sees <em>their own</em> projected revenue, the pitch
          becomes about <em>their</em> opportunity — not ours. It creates instant FOMO because the
          numbers are too compelling to ignore.
        </p>
      </div>

    </div>
  );
}
