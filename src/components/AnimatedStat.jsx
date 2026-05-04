import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import './AnimatedStat.css';

export default function AnimatedStat({
  value,
  suffix = '',
  prefix = '',
  label,
  copywriting,
  decimals = 0,
  duration = 2.5,
  variant = 'default'
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => {
          setDisplayValue(parseFloat(latest.toFixed(decimals)));
        }
      });
      return controls.stop;
    }
  }, [isInView, value, duration, decimals]);

  const formatCount = (n) => {
    if (decimals > 0) return n.toFixed(decimals);
    return Math.floor(n).toLocaleString('en-US');
  };

  return (
    <motion.div 
      ref={ref} 
      className={`animated-stat animated-stat--${variant}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="animated-stat__number-wrap">
        <div className="animated-stat__number">
          {prefix && <span className="animated-stat__prefix">{prefix}</span>}
          <span className="animated-stat__value">{formatCount(displayValue)}</span>
          {suffix && <span className="animated-stat__suffix">{suffix}</span>}
        </div>
        <div className="animated-stat__glow"></div>
      </div>
      <div className="animated-stat__text">
        {label && <h4 className="animated-stat__label">{label}</h4>}
        {copywriting && <p className="animated-stat__copy">{copywriting}</p>}
      </div>
    </motion.div>
  );
}
