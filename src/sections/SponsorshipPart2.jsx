import { motion } from 'framer-motion';
import './Sponsorship.css';

import imgMajorAutoBrand from '../image/Major_Auto_Brand.png';
import imgGlobalTechCompany from '../image/Global_Tech_Company.png';
import imgFashionWeekPopUp from '../image/Fashion_Week_Pop-Up.png';

const GALLERY = [
  { brand: 'Major Auto Brand', desc: 'New Model Launch in the Rotunda', stats: '15,000 leads generated in 3 days', img: imgMajorAutoBrand },
  { brand: 'Global Tech Company', desc: 'Interactive Product Experience, 6 Weeks', stats: '2.5M impressions, 400K interactions', img: imgGlobalTechCompany },
  { brand: 'Fashion Week Pop-Up', desc: '4-Week Limited Run', stats: '200% Target Foot Traffic Achieved', img: imgFashionWeekPopUp }
];

export default function SponsorshipPart2() {
  return (
    <section
      id="sponsors2"
      className="section spons"
      style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
    >
      <div className="section-inner spons__gallery-wrap" style={{ width: '100%', padding: '0 2rem' }}>

        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="display-title"><span className="text-gold">Sponsorship</span> Activations</h2>
          <p className="body-text">Don't just launch a product. Create a movement.</p>
        </motion.div>

        <div className="spons__gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }}>
          {GALLERY.map((item, i) => (
            <motion.div
              key={i}
              className="spons__gallery-card glass-card"
              style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', padding: 0 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.15 }}
              whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(201,168,76,0.18)' }}
            >
              <div className="spons__gallery-img-wrapper" style={{ height: '300px', overflow: 'hidden' }}>
                <motion.img
                  src={item.img}
                  alt={item.brand}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="spons__gallery-info" style={{ padding: '2rem' }}>
                <h4 className="spons__gallery-brand" style={{ fontSize: '1.6rem', marginBottom: '0.8rem' }}>{item.brand}</h4>
                <p className="spons__gallery-desc" style={{ color: '#ccc', marginBottom: '1.5rem', fontSize: '1.1rem' }}>{item.desc}</p>
                <motion.div
                  className="spons__gallery-stats"
                  style={{ color: 'var(--color-gold)', fontWeight: 'bold', fontSize: '1.1rem' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.12 }}
                >
                  {item.stats}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
