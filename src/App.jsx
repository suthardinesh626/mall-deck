import { Suspense, lazy, useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Hub from './components/Hub';
import ChapterTransition from './components/ChapterTransition';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import './styles/global.css';
import './App.css';

// Lazy-load sections
const Hero          = lazy(() => import('./sections/Hero'));
const WhyMOA        = lazy(() => import('./sections/WhyMOA'));
const WhyMOAPart2   = lazy(() => import('./sections/WhyMOAPart2'));
const Retail        = lazy(() => import('./sections/Retail'));
const Dining        = lazy(() => import('./sections/Dining'));
const Entertainment = lazy(() => import('./sections/Entertainment'));
const EventsPart1   = lazy(() => import('./sections/EventsPart1'));
const EventsVenues  = lazy(() => import('./sections/EventsVenues'));
const EventsPart2   = lazy(() => import('./sections/EventsPart2'));
const Venues        = lazy(() => import('./sections/Venues'));
const SponsorshipPart1 = lazy(() => import('./sections/SponsorshipPart1'));
const SponsorshipPart2 = lazy(() => import('./sections/SponsorshipPart2'));
const Leasing       = lazy(() => import('./sections/Leasing'));

// Chapter transition factory
const chapter = (line1, line2, ch) => {
  return function ChapterSlide() {
    return <ChapterTransition line1={line1} line2={line2} chapter={ch} />;
  };
};

// Narrative arc: Hero → Hub → chapters with interstitials
const SLIDES = [
  // 0: Opening
  Hero,
  // 1: Hub menu
  Hub,
  // 2: Chapter I — The Scale
  chapter("This is not a mall.", "It's America's greatest destination.", "Chapter I — The Scale"),
  // 3-4: Why MOA
  WhyMOA,
  WhyMOAPart2,
  // 5: Chapter II — The Energy
  chapter("You've seen the scale.", "Now feel the energy.", "Chapter II — The Energy"),
  // 6-7: Retail & Dining
  Retail,
  Dining,
  // 8: Chapter III — The Experience
  chapter("This isn't a mall.", "It's a stage.", "Chapter III — The Experience"),
  // 9-12: Entertainment & Events
  Entertainment,
  EventsPart1,
  EventsVenues,
  EventsPart2,
  // 13: Chapter IV — The Ecosystem
  chapter("From audience to ecosystem.", "Where brands become movements.", "Chapter IV — The Ecosystem"),
  // 14-15: Sponsorship
  SponsorshipPart1,
  SponsorshipPart2,
  // 16: Chapter V — The Opportunity
  chapter("Now imagine your brand here.", "This is where it starts.", "Chapter V — The Opportunity"),
  // 17: Leasing
  Leasing,
];

// Labels for nav dots (short)
const SLIDE_LABELS = [
  'Intro', 'Menu',
  '—', 'Why MOA', 'Regional',
  '—', 'Retail', 'Dining',
  '—', 'Entertainment', 'Events', 'Venues', 'Gallery',
  '—', 'Sponsorship', 'Activations',
  '—', 'Leasing',
];

function SectionFallback() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 32, height: 1, background: 'var(--color-gold)', animation: 'pulse 1s ease-in-out infinite alternate', opacity: 0.4 }} />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scale, setScale] = useState(1);

  useScrollAnimation({ threshold: 0.15, once: true });

  const totalSlides = SLIDES.length;

  const goNext = () => setCurrentSlide(p => Math.min(p + 1, totalSlides - 1));
  const goPrev = () => setCurrentSlide(p => Math.max(p - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  useEffect(() => {
    const updateScale = () => {
      const targetW = 1920;
      const targetH = 1080;
      const scaleW = window.innerWidth / targetW;
      const scaleH = window.innerHeight / targetH;
      setScale(Math.min(scaleW, scaleH));
    };
    window.addEventListener('resize', updateScale);
    updateScale();
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <>
      <CustomCursor />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <div id="deck-viewport" style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'fixed', top: 0, left: 0 }}>
        <div id="deck-canvas" style={{ width: '1920px', height: '1080px', transform: `scale(${scale})`, position: 'relative', background: 'var(--color-surface)', opacity: loaded ? 1 : 0, transition: 'opacity 0.8s ease 0.2s', overflow: 'hidden' }}>
          {SLIDES.map((SlideComponent, index) => (
            <div key={index} className={`slide-container ${index === currentSlide ? 'active' : ''}`}>
              <Suspense fallback={<SectionFallback />}>
                <SlideComponent setCurrentSlide={setCurrentSlide} />
              </Suspense>
            </div>
          ))}
        </div>

        {/* Labeled nav dots */}
        <div className="deck-nav">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`deck-nav-dot ${i === currentSlide ? 'active' : ''} ${SLIDE_LABELS[i] === '—' ? 'deck-nav-dot--chapter' : ''}`}
              onClick={() => setCurrentSlide(i)}
            >
              <span className="deck-nav-label">{SLIDE_LABELS[i] || ''}</span>
            </div>
          ))}
        </div>

        {/* Slide counter + controls */}
        <div className="deck-slide-counter">
          {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </div>

        <div className="deck-controls">
          <button className="deck-btn deck-btn--home" onClick={() => setCurrentSlide(0)} title="Restart from beginning">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12L12 3l9 9" />
              <path d="M9 21V12h6v9" />
            </svg>
          </button>
          <button className="deck-btn deck-btn--menu" onClick={() => setCurrentSlide(1)} title="Back to Hub">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </button>
          <button className="deck-btn" onClick={goPrev}>&#8592;</button>
          <button className="deck-btn" onClick={goNext}>&#8594;</button>
        </div>
      </div>
    </>
  );
}
