import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import './PageTransition.css';

export default function PageTransition({ children, onBack, viewName }) {
  return (
    <motion.div
      className="page-transition-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Back to Hub</span>
        </button>
        {viewName && <div className="page-view-name">{viewName}</div>}
      </div>
      
      <div className="page-content">
        {children}
      </div>
    </motion.div>
  );
}
