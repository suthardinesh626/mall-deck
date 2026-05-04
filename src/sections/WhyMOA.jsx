import { motion } from 'framer-motion';
import AnimatedStat from '../components/AnimatedStat';
import CTAButton from '../components/CTAButton';
import './WhyMOA.css';

const STAT_CARDS = [
  { id: 'visitors',  value: 40,   suffix: 'M+',  label: 'Visitors Annually',        decimals: 0,  delay: 0   },
  { id: 'sqft',      value: 5.6,  suffix: 'M',   label: 'Square Feet',              decimals: 1,  delay: 0.1 },
  { id: 'stores',    value: 520,  suffix: '+',   label: 'Retail Stores',             decimals: 0,  delay: 0.2 },
  { id: 'regional',  value: 60,   suffix: '%',   label: 'Visitors from 150+ Miles',  decimals: 0,  delay: 0.3 },
  { id: 'sales',     value: 2,    suffix: 'B+',  label: 'Annual Retail Sales',       prefix: '$',  decimals: 0, delay: 0.4 },
  { id: 'rides',     value: 27,   suffix: '',    label: 'Rides: Nickelodeon Universe', decimals: 0, delay: 0.5 },
];

const LOCATION_ITEMS = [
  {
    id: 'airport',
    label: '30 MIN FROM MSP AIRPORT',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L13 8h5l-4 3 1.5 5.5L10 13l-5.5 3.5L6 11 2 8h5L10 2Z"
              stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" fill="none"/>
        <circle cx="10" cy="18" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: 'highway',
    label: 'INTERSECTION OF I-494 & HWY 77',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.3" fill="none"/>
      </svg>
    ),
  },
  {
    id: 'location',
    label: 'BLOOMINGTON, MINNESOTA',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2C7.24 2 5 4.24 5 7c0 4 5 11 5 11s5-7 5-11c0-2.76-2.24-5-5-5Z"
              stroke="currentColor" strokeWidth="1.3" fill="none"/>
        <circle cx="10" cy="7" r="1.8" fill="currentColor"/>
      </svg>
    ),
  },
];

export default function WhyMOA({ setCurrentSlide }) {
  return (
    <section id="why-moa" className="section wmoa">
      <div className="wmoa__bg" aria-hidden="true">
        <div className="wmoa__bg-glow" />
      </div>

      <div className="wmoa__main section-inner">
        <div className="wmoa__left">
          <motion.span 
            className="gold-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Why Mall of America
          </motion.span>

          <motion.h2 
            className="wmoa__headline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Not the largest mall<br />
            in America.<br />
            <em className="wmoa__headline-em">The largest<br />destination.</em>
          </motion.h2>

          <motion.div 
            className="wmoa__divider" 
            aria-hidden="true" 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <motion.div 
            className="wmoa__left-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <CTAButton
              id="whymoa-cta-leasing"
              variant="outline"
              onClick={() => setCurrentSlide && setCurrentSlide(17)}
              icon={
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor"
                        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
            >
              Explore Leasing
            </CTAButton>
          </motion.div>
        </div>

        <div className="wmoa__right">
          <div className="wmoa__grid" role="list" aria-label="Mall of America statistics">
            {STAT_CARDS.map((card) => (
              <motion.article
                key={card.id}
                id={`wmoa-stat-${card.id}`}
                className="wmoa__card glass-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: card.delay }}
                role="listitem"
              >
                <div className="wmoa__card-number">
                  <AnimatedStat
                    value={card.value}
                    suffix={card.suffix}
                    prefix={card.prefix || ''}
                    decimals={card.decimals}
                    variant="compact"
                  />
                </div>
                <p className="wmoa__card-label">{card.label}</p>
              </motion.article>
            ))}
          </div>

          <motion.div 
            className="wmoa__facts" 
            aria-label="Additional facts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: '🏨', text: '1,600 hotel rooms attached' },
              { icon: '🍽️', text: '50+ restaurants and dining experiences' },
              { icon: '💼', text: '30,000 jobs supported directly' },
              { icon: '🎡', text: '7-acre Theme Park indoors' },
            ].map((fact) => (
              <div key={fact.text} className="wmoa__fact">
                <span className="wmoa__fact-icon" aria-hidden="true">{fact.icon}</span>
                <span className="wmoa__fact-text">{fact.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="wmoa__location-strip" role="complementary" aria-label="Location highlights">
        {LOCATION_ITEMS.map((item, i) => (
          <div key={item.id} className="wmoa__location-item-wrap">
            {i > 0 && <div className="wmoa__location-sep" aria-hidden="true" />}
            <div id={`wmoa-location-${item.id}`} className="wmoa__location-item">
              <span className="wmoa__location-icon">{item.icon}</span>
              <span className="wmoa__location-label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
