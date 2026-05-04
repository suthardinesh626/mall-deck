import { useEffect, useRef, useState } from 'react';
import VideoBackground from '../components/VideoBackground';
import StatCounter from '../components/StatCounter';
import CTAButton from '../components/CTAButton';
import './Hero.css';

const YOUTUBE_SRC = 'https://www.youtube.com/embed/4DP_xdsgtGo';

const STATS = [
  { value: 520,    suffix: '+',             label: 'Stores & Dining' },
  { value: 40,     suffix: 'M',             label: 'Visitors / Year' },
  { value: 5.6,    suffix: 'M SQ FT',       label: 'Total Space',    decimals: 1 },
];

const LINES = [
  { text: 'BLOOMINGTON, MINNESOTA', className: 'hero2__eyebrow', delay: 300 },
  { text: "America's",              className: 'hero2__line hero2__line--white',  delay: 600  },
  { text: 'Greatest',               className: 'hero2__line hero2__line--gold',   delay: 850  },
  { text: 'Destination.',           className: 'hero2__line hero2__line--white',  delay: 1100 },
];

export default function Hero({ setCurrentSlide }) {
  const [heroVisible, setHeroVisible] = useState(false);
  const [textHidden, setTextHidden] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [linesVisible, setLinesVisible] = useState(LINES.map(() => false));
  const lineTimers = useRef([]);
  const iframeRef = useRef(null);

  useEffect(() => {
    const heroTimer = setTimeout(() => setHeroVisible(true), 80);
    LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setLinesVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, line.delay + 300);
      lineTimers.current.push(t);
    });

    return () => {
      clearTimeout(heroTimer);
      lineTimers.current.forEach(clearTimeout);
    };
  }, []);

  const toggleMute = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const command = isMuted ? 'unMute' : 'mute';
    iframe.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func: command, args: [] }),
      '*'
    );
    setIsMuted(prev => !prev);
  };

  return (
    <section
      id="hero"
      className={`section hero2 ${heroVisible ? 'hero2--visible' : ''}`}
      aria-label="Mall of America — hero"
    >
      <VideoBackground
        src={YOUTUBE_SRC}
        overlayOpacity={textHidden ? 0.25 : 0.60}
        gradientOverlay
        iframeRef={iframeRef}
      />

      <div className="hero2__watch-wrap">
        <button
          id="hero-watch-video-btn"
          className={`hero2__watch-btn ${textHidden ? 'hero2__watch-btn--active' : ''}`}
          onClick={() => setTextHidden(prev => !prev)}
        >
          <span className="hero2__watch-icon" aria-hidden="true">
            {textHidden ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
                <path d="M10 8l6 4-6 4V8z" fill="currentColor"/>
              </svg>
            )}
          </span>
          {textHidden ? 'Show Content' : 'Watch Video'}
        </button>
      </div>

      <div className={`hero2__content ${textHidden ? 'hero2__content--hidden' : ''}`}>
        <div className="hero2__headline-block">
          {LINES.map((line, i) => (
            <div
              key={i}
              className={`${line.className} hero2__animate ${linesVisible[i] ? 'hero2__animate--in' : ''}`}
            >
              {line.text}
            </div>
          ))}
        </div>

        <div
          className={`hero2__rule hero2__animate ${linesVisible[3] ? 'hero2__animate--in' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        />

        <div
          className={`hero2__stats hero2__animate ${linesVisible[3] ? 'hero2__animate--in' : ''}`}
          style={{ transitionDelay: '0.35s' }}
        >
          {STATS.map((stat, i) => (
            <div key={i} className="hero2__stat-item">
              {i > 0 && <span className="hero2__stat-sep">|</span>}
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals || 0}
                duration={2400}
              />
            </div>
          ))}
        </div>

        <div
          className={`hero2__actions hero2__animate ${linesVisible[3] ? 'hero2__animate--in' : ''}`}
          style={{ transitionDelay: '0.55s' }}
        >
          <CTAButton
            id="hero-cta-explore"
            variant="primary"
            onClick={() => setCurrentSlide(1)}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            }
          >
            Explore the Property
          </CTAButton>
          <CTAButton
            id="hero-cta-leasing"
            variant="outline"
            href="mailto:leasing@mallofamerica.com"
          >
            Contact Leasing
          </CTAButton>
        </div>
      </div>

      <button
        className="hero2__scroll-btn"
        onClick={() => setCurrentSlide(1)}
      >
        <span className="hero2__scroll-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span className="hero2__scroll-label">Menu</span>
      </button>

      <div className="hero2__corner hero2__corner--tl" />
      <div className="hero2__corner hero2__corner--tr" />
      <div className="hero2__corner hero2__corner--bl" />
      <div className="hero2__corner hero2__corner--br" />

      <button
        id="hero-mute-btn"
        className={`hero2__mute-btn ${!isMuted ? 'hero2__mute-btn--unmuted' : ''}`}
        onClick={toggleMute}
      >
        {isMuted ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M23 9l-6 6M17 9l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15.54 8.46a5 5 0 010 7.07" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M19.07 4.93a10 10 0 010 14.14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        )}
        <span className="hero2__mute-label">{isMuted ? 'Unmute' : 'Mute'}</span>
      </button>
    </section>
  );
}
