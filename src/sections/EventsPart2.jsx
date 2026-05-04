import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Events.css';

import imgSamsungGalaxyLaunch from '../image/Samsung_Galaxy_Launch.png';
import imgFortune500QuarterlyGala from '../image/Fortune_500_Quarterly_Gala.png';
import imgSummerConcertSeriesFinale from '../image/Summer_Concert_Series_Finale.png';

const PAST_EVENTS = [
  { id: 1, type: 'CONCERTS', title: 'Summer Concert Series', img: imgSummerConcertSeriesFinale },
  { id: 2, type: 'BRAND ACTIVATIONS', title: 'Samsung Galaxy Launch', img: imgSamsungGalaxyLaunch },
  { id: 3, type: 'CORPORATE', title: 'Quarterly Gala', img: imgFortune500QuarterlyGala },
];
const HQ_LOGOS = ['Target', 'Best Buy', 'General Mills', '3M', 'US Bancorp', 'Medtronic'];

export default function EventsPart2() {
  const [filter, setFilter] = useState('ALL');
  const filteredEvents = filter === 'ALL' ? PAST_EVENTS : PAST_EVENTS.filter(e => e.type === filter);

  return (
    <section id="events2" className="section events" style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingTop: '4rem' }}>
      <div className="section-inner" style={{ flex: '1', display: 'flex', flexDirection: 'column', padding: '0 2rem' }}>
        <motion.div
          className="events__gallery"
          style={{ flex: 1, minHeight: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="events__tabs"
            style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {['ALL', 'CONCERTS', 'BRAND ACTIVATIONS', 'CORPORATE'].map(tab => (
              <motion.button
                key={tab}
                className={`events__tab ${filter === tab ? 'events__tab--active' : ''}`}
                onClick={() => setFilter(tab)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                {tab}
              </motion.button>
            ))}
          </motion.div>

          <div style={{ gridTemplateColumns: 'repeat(3, 1fr)', display: 'grid', gap: '2rem' }}>
            <AnimatePresence mode="popLayout">
              {filteredEvents.slice(0, 3).map((ev, i) => (
                <motion.div
                  key={ev.id}
                  className="events__gallery-card"
                  style={{ height: 'auto', display: 'flex', flexDirection: 'column' }}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="events__gallery-img-wrapper" style={{ height: '220px' }}>
                    <img src={ev.img} alt={ev.title} className="events__gallery-img" />
                  </div>
                  <div className="events__gallery-info" style={{ padding: '1.5rem' }}>
                    <span className="events__gallery-type" style={{ fontSize: '0.85rem' }}>{ev.type}</span>
                    <h4 className="events__gallery-title" style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>{ev.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          className="events__corporate glass-card"
          style={{ margin: '2rem 0', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="events__corp-label text-gold" style={{ fontSize: '1.2rem' }}>
            Fortune 500 Headquarters Within 30 Minutes:
          </span>
          <div className="events__corp-logos" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', margin: '1.5rem 0' }}>
            {HQ_LOGOS.map((logo, i) => (
              <motion.span
                key={i}
                className="events__corp-logo"
                style={{ fontWeight: 'bold', fontSize: '1.1rem' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.55 + i * 0.07 }}
              >
                {logo}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
