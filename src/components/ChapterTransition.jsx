import { motion } from 'framer-motion';
import './ChapterTransition.css';

export default function ChapterTransition({ line1, line2, chapter }) {
  return (
    <div className="chapter-transition">
      <div className="chapter-transition__bg" aria-hidden="true">
        <div className="chapter-transition__glow" />
      </div>

      <div className="chapter-transition__content">
        {chapter && (
          <motion.span
            className="chapter-transition__chapter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {chapter}
          </motion.span>
        )}

        <motion.div
          className="chapter-transition__rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        <motion.h2
          className="chapter-transition__line1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {line1}
        </motion.h2>

        {line2 && (
          <motion.p
            className="chapter-transition__line2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            {line2}
          </motion.p>
        )}

        <motion.div
          className="chapter-transition__rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}
