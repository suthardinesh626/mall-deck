import { motion } from 'framer-motion';
import './Events.css';

const VENUES = [
  { name: 'East Broadway Stage', capacity: '1,300 Seated', bestFor: 'Concerts · Performances · Award Shows' },
  { name: 'The Rotunda', capacity: '2,000 Standing', bestFor: 'Brand Activations · Product Launches' },
  { name: 'North Garden', capacity: '500 Seated / 1,200 Standing', bestFor: 'Corporate Events · Conventions' }
];

const STATS = [
  { num: '40M', label: 'Captive audience per year' },
  { num: '300+', label: 'Events hosted annually' },
  { num: '$0', label: 'Marketing spend to fill the room' },
];

export default function EventsVenues() {
  return (
    <section
      id="events-venues"
      className="section events"
      style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
    >
      <div className="section-inner" style={{ width: '100%', padding: '0 2rem' }}>

        <motion.div
          style={{ textAlign: 'center', marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h2 className="display-title">Venue <span className="text-gold">Spaces</span></h2>
          <p className="body-text">World-class facilities beyond the typical retail experience.</p>
        </motion.div>

        <div
          className="events__venues"
          style={{ padding: '2vh 0', marginBottom: '3rem' }}
        >
          <div
            className="events__venue-grid"
            style={{ gridTemplateColumns: 'repeat(3, 1fr)', display: 'grid', gap: '2rem' }}
          >
            {VENUES.map((venue, i) => (
              <motion.div
                key={i}
                className="events__venue-card glass-card"
                style={{ padding: '2.5rem' }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -5, boxShadow: '0 12px 30px rgba(201,168,76,0.2)' }}
              >
                <h3 className="events__venue-name" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                  {venue.name}
                </h3>
                <div className="events__venue-capacity" style={{ marginBottom: '1.5rem' }}>
                  <span style={{ color: '#ccc', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Capacity</span>
                  <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>{venue.capacity}</span>
                </div>
                <div className="events__venue-best">
                  <span style={{ color: '#ccc', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Best For</span>
                  <p style={{ fontSize: '1.1rem', color: 'var(--color-gold)', margin: 0 }}>{venue.bestFor}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats bar — each number counts up via stagger */}
        <motion.div
          className="events__stats glass-card"
          style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '2rem', marginTop: '2rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.num}
              className="events__stat"
              style={{ textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
            >
              <span className="events__stat-number" style={{ fontSize: '3.5rem', display: 'block', marginBottom: '0.5rem', color: 'var(--color-gold)' }}>
                {s.num}
              </span>
              <span className="events__stat-text" style={{ fontSize: '1.1rem' }}>{s.label}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
