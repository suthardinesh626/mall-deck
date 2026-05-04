import { motion } from 'framer-motion';
import CTAButton from '../components/CTAButton';
import Simulator from '../components/Simulator';
import VideoBackground from '../components/VideoBackground';
import './Leasing.css';

export default function Leasing() {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully! Our team will contact you within 24 hours.");
    e.target.reset();
  };

  return (
    <section id="leasing" className="section leasing">
      <VideoBackground gradientOverlay={true} overlayOpacity={0.85} />

      <div className="leasing__layout section-inner">

        {/* ── Left: Simulator ── */}
        <motion.div
          className="leasing__simulator-col"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Simulator />
        </motion.div>

        {/* ── Right: Contact Form ── */}
        <motion.div
          className="leasing__form-col"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="leasing__form-card glass-panel">
            <h3 className="leasing__form-title">Start the Conversation</h3>
            <p className="leasing__form-sub">Inquire about availability, rates, and foot traffic data.</p>

            <form className="leasing__form" onSubmit={handleFormSubmit}>
              <div className="leasing__form-group">
                <input type="text" id="name" placeholder="Name" required className="leasing__input" />
              </div>
              <div className="leasing__form-row">
                <div className="leasing__form-group">
                  <input type="text" id="company" placeholder="Company Name" required className="leasing__input" />
                </div>
                <div className="leasing__form-group">
                  <input type="text" id="brand" placeholder="Brand/Category" required className="leasing__input" />
                </div>
              </div>
              <div className="leasing__form-group">
                <select id="spaceType" required className="leasing__select" defaultValue="">
                  <option value="" disabled>Select Space Type...</option>
                  <option value="luxury">Luxury & Premium</option>
                  <option value="retail">Standard Retail / Flagship</option>
                  <option value="fb">Food & Beverage / Restaurant</option>
                  <option value="flex">Pop-Up / Flexible / Kiosk</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <div className="leasing__form-group">
                <textarea id="message" placeholder="Message or specific requirements" rows="4" className="leasing__input leasing__textarea" required></textarea>
              </div>

              <CTAButton variant="primary" className="leasing__submit-btn" style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}>
                REQUEST LEASING INFO
              </CTAButton>

              <p className="leasing__form-note">Our leasing team responds within 24 hours.</p>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
