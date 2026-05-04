import { motion } from 'framer-motion';
import VideoBackground from '../components/VideoBackground';
import './Events.css';
import videoConcertGeneration from '../video/Concert_Video_Generation.mp4';

export default function EventsPart1() {
  return (
    <section id="events1" className="section events" style={{ height: '100%', position: 'relative' }}>
      <VideoBackground src={videoConcertGeneration} overlayOpacity={0.7} gradientOverlay />

      {/* Animated gold accent line sweeping in from left */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '13%',
          left: '5%',
          height: '3px',
          background: 'linear-gradient(90deg, var(--color-gold), transparent)',
          zIndex: 10,
          transformOrigin: 'left',
        }}
        initial={{ scaleX: 0, width: '30%' }}
        animate={{ scaleX: 1, width: '30%' }}
        transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      <div
        style={{ position: 'absolute', bottom: '15%', left: '5%', zIndex: 10 }}
      >
        <motion.h2
          className="events__headline"
          style={{ fontSize: '5rem', margin: 0, lineHeight: '1.1' }}
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          A Stage. An Audience. <br />
          <span className="text-gold">A Platform.</span>
        </motion.h2>

        <motion.p
          className="events__subheadline body-lg"
          style={{ marginTop: '1rem', opacity: 0.9, fontSize: '1.5rem' }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          300+ Events Per Year. 40 Million Attendees.
        </motion.p>
      </div>
    </section>
  );
}
