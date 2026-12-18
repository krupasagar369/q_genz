"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';

interface Slide {
  eyebrow: string;
  headline: string;
  highlight?: string;
  description: string;
  ctas: { label: string; href: string; primary: boolean }[];
  image: string;
  alt: string;
  overlay: string;
  textTone: 'light' | 'dark';
}

const SLIDES: Slide[] = [
  {
    eyebrow: 'Engineer. Empower. Evolve.',
    headline: 'Empowering Businesses. ',
    highlight: 'Exceptional Talent and Solutions.',
    description:
      'Connect with top professionals and strengthen your business through personalized talent sourcing, digital marketing, content creation and market research.',
    ctas: [
      { label: 'Explore Our Services', href: '#services', primary: true },
      { label: 'Connect With Us', href: '#contact', primary: false },
    ],
    image:
      'https://images.pexels.com/photos/36169774/pexels-photo-36169774.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Illuminated semiconductor microchips on a circuit board with electric cyan tones',
    overlay: 'bg-linear-to-r from-navy/95 via-navy/75 to-navy/30',
    textTone: 'light',
  },
  {
    eyebrow: 'Specialized Talent Solutions',
    headline: 'Exceptional Talent. ',
    highlight: 'Extraordinary Possibilities.',
    description:
      'Discover personalized permanent staffing, contract staffing and executive search solutions designed to connect your organization with skilled professionals who align with your business objectives.',
    ctas: [
      { label: 'Explore Staffing Solutions', href: '#services', primary: true },
      { label: 'Find Your Next Hire', href: '#contact', primary: false },
    ],
    image:
      '/images/hero-talent.jpeg',
    alt: 'Diverse group of professionals collaborating in a modern office meeting',
    overlay: 'bg-linear-to-r from-navy/92 via-navy/70 to-navy/25',
    textTone: 'light',
  },
  {
    eyebrow: 'Executive Search Solutions',
    headline: 'Exceptional Leadership. ',
    highlight: 'Stronger Business Futures.',
    description:
      'Find experienced executives and senior professionals who can drive leadership, innovation and sustainable business growth.',
    ctas: [
      { label: 'Explore Executive Search', href: '#services', primary: true },
      { label: 'Discuss Your Requirements', href: '#contact', primary: false },
    ],
    image:
      'https://images.pexels.com/photos/6755078/pexels-photo-6755078.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Advanced motherboard with microchips representing semiconductor wafer and embedded technology',
    overlay: 'bg-linear-to-r from-navy/95 via-navy/78 to-royal-900/40',
    textTone: 'light',
  },
  {
    eyebrow: 'Strategic Business Solutions',
    headline: 'Transform Ideas Into ',
    highlight: 'Meaningful Business Impact.',
    description:
      'Strengthen your brand presence, engage your audience and make informed decisions through digital marketing, professional content creation and actionable market research.',
    ctas: [
      { label: 'Explore Business Solutions', href: '#services', primary: true },
      { label: "Let's Connect", href: '#contact', primary: false },
    ],
    image:
      'https://images.pexels.com/photos/7793118/pexels-photo-7793118.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Business professionals analyzing charts during strategic planning meeting',
    overlay: 'bg-linear-to-r from-navy/93 via-navy/72 to-navy/30',
    textTone: 'light',
  },
];

const AUTOPLAY_MS = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<number | null>(null);

  const go = useCallback((dir: 1 | -1) => {
    setActive((a) => (a + dir + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, go, active]);

  const slide = SLIDES[active];
  

  return (
    <section id="home" className="relative" aria-label="Introduction">
      <div className="hero-stage relative h-[92vh] min-h-[560px] w-full overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={active}
            src={slide.image}
            alt={slide.alt}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="hero-photo absolute inset-0 h-full w-full object-cover"
            loading="eager" fetchPriority={active === 0 ? "high" : "auto"}
          />
        </AnimatePresence>
        <div className={`hero-overlay absolute inset-0 ${slide.overlay}`} aria-hidden="true" />

        {/* animated circuit accents */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-60"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M-10 ${110 - i * 28} H420 L470 ${70 - i * 20} H820 L870 ${110 - i * 28} H1450`}
              stroke="#00C9F5"
              strokeOpacity={0.35 - i * 0.1}
              strokeWidth="1.5"
            >
              <animate
                attributeName="stroke-dasharray"
                values="0 600; 220 600; 0 600"
                dur={`${7 + i * 2}s`}
                repeatCount="indefinite"
              />
            </path>
          ))}
        </svg>

        <div className="hero-copy relative z-10 mx-auto flex h-full max-w-8xl flex-col justify-center px-5 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-cyan2">
                <span className="h-px w-10 bg-cyan2" aria-hidden="true" />
                {slide.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
                {slide.headline}
                <span className="bg-linear-to-r from-cyan2 to-royal-200 bg-clip-text text-transparent">
                  {slide.highlight}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cloud/90 sm:text-lg">
                {slide.description}
              </p>
              <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
                {slide.ctas.map((cta) =>
                  cta.primary ? (
                    <a
                      key={cta.label}
                      href={cta.href}
                      className="group inline-flex items-center gap-2 rounded-md bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-royal/40 transition-all hover:-translate-y-0.5 hover:bg-cyan2 hover:text-navy"
                    >
                      {cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <a
                      key={cta.label}
                      href={cta.href}
                      className="inline-flex items-center gap-2 rounded-md border border-cloud/40 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-cyan2 hover:text-cyan2"
                    >
                      {cta.label}
                    </a>
                  )
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* controls */}
        <div className="hero-controls absolute inset-x-0 bottom-8 z-20">
          <div className="mx-auto flex max-w-8xl items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-3" role="tablist" aria-label="Hero slides">
              {SLIDES.map((s, i) => (
                <button
                  key={s.eyebrow}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? 'w-10 bg-cyan2' : 'w-4 bg-cloud/50 hover:bg-cloud/80'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause carousel' : 'Play carousel'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cloud/40 text-white transition-colors hover:border-cyan2 hover:text-cyan2"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cloud/40 text-white transition-colors hover:border-cyan2 hover:text-cyan2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cloud/40 text-white transition-colors hover:border-cyan2 hover:text-cyan2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


