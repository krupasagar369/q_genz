'use client';
import { useEffect, useRef, useState, useCallback, type ReactNode } from 'react';

export default function VideoIntro({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);
  const video = useRef<HTMLVideoElement>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try { sessionStorage.setItem('qgenz-intro-seen', '1'); } catch {}
    setLeaving(true);
    fadeTimer.current = setTimeout(() => setActive(false), 350);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try { if (sessionStorage.getItem('qgenz-intro-seen')) return; } catch {}
    setActive(true);
  }, []);
  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skip.current?.focus();
    const timer = setTimeout(close, 4650);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    video.current?.play().catch(close);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close]);
  useEffect(() => () => { if (fadeTimer.current) clearTimeout(fadeTimer.current); }, []);
  return <>
    <div inert={active}>{children}</div>
    {active && <div role="dialog" aria-modal="true" aria-label="QGENZ DESIGN introduction"
      className={`fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center bg-[#202A44] transition-opacity duration-[350ms] ${leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <video ref={video} src="/videos/intro.mp4" autoPlay muted playsInline preload="auto"
        onEnded={close} onError={close} className="absolute inset-0 block h-full w-full object-cover object-center" aria-hidden="true" />
      <button ref={skip} type="button" onClick={close} className="absolute z-10 right-4 top-4 sm:right-8 sm:top-8 rounded-full border border-white/50 bg-[#202A44]/90 px-5 py-3 text-sm font-semibold text-white hover:bg-[#0057D9] focus-visible:outline-2 focus-visible:outline-white">Skip Intro →</button>
    </div>}
  </>;
}