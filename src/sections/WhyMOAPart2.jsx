import { motion } from 'framer-motion';
import './WhyMOA.css';

export default function WhyMOAPart2() {
  return (
    <section id="why-moa-2" className="section wmoa flex-center" style={{ height: '100%', position: 'relative' }}>
      <div className="wmoa__bg" aria-hidden="true">
        <div className="wmoa__bg-glow" />
      </div>

      <div className="wmoa__reach section-inner" style={{ paddingTop: '5%' }}>

        {/* Concentric rings with staggered scale-in */}
        <div className="wmoa__map" aria-label="Regional reach visualization">
          {[
            { cls: 'wmoa__ring wmoa__ring--outer', delay: 0, label: <span className="wmoa__ring-label wmoa__ring-label--outer">NATIONAL</span> },
            { cls: 'wmoa__ring wmoa__ring--mid',   delay: 0.15, label: <span className="wmoa__ring-label wmoa__ring-label--mid">REGIONAL<br/><small>4-hr drive</small></span> },
            { cls: 'wmoa__ring wmoa__ring--inner', delay: 0.3, label: <span className="wmoa__ring-label wmoa__ring-label--inner">LOCAL</span> },
          ].map(({ cls, delay, label }, i) => (
            <motion.div
              key={i}
              className={cls}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {label}
            </motion.div>
          ))}

          {/* Pulsing center pin */}
          <motion.div
            className="wmoa__pin"
            aria-hidden="true"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.45, type: 'spring', stiffness: 300 }}
          >
            <div className="wmoa__pin-dot" />
            <div className="wmoa__pin-pulse" />
            <div className="wmoa__pin-pulse wmoa__pin-pulse--2" />
          </motion.div>
        </div>

        {/* Copy — staggered slide in from right */}
        <div className="wmoa__reach-copy">
          <motion.span
            className="gold-label"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Regional Gravity
          </motion.span>

          <motion.h3
            className="wmoa__reach-headline"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            40% of the U.S. population<br />
            lives within a{' '}
            <span className="text-gold">500-mile radius.</span>
          </motion.h3>

          <motion.p
            className="wmoa__reach-body body-lg"
            style={{ marginBottom: '2rem' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            The Upper Midwest is one of the most densely connected drive-markets in
            North America. MOA sits at the center — reachable from Chicago, Milwaukee,
            Kansas City, and beyond in a single tank of gas.
          </motion.p>

          <div className="wmoa__reach-stats">
            {[
              { num: '60%', desc: 'of visitors traveled 150+ miles specifically to visit MOA' },
              { num: '13',  desc: 'states within a 4-hour drive radius' },
              { num: '30',  desc: 'minutes from MSP International Airport' },
            ].map((s, i) => (
              <motion.div
                key={s.num}
                className="wmoa__reach-stat"
                style={{ marginBottom: '1.5rem' }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
              >
                <span style={{ fontSize: '2.5rem', fontFamily: 'var(--font-mono)', fontWeight: 'bold', color: 'var(--color-gold)', display: 'block', marginBottom: '0.2rem' }}>
                  {s.num}
                </span>
                <span style={{ fontSize: '1.1rem', color: '#ccc' }}>{s.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
