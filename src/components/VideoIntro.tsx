"use client";

import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";

export default function VideoIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"checking" | "playing" | "leaving" | "done">("checking");

  const finished = useRef(false);
  const playbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    if (finished.current) return;
    finished.current = true;

    if (playbackTimer.current) clearTimeout(playbackTimer.current);
    if (loadingTimer.current) clearTimeout(loadingTimer.current);

    try {
      sessionStorage.setItem("qgenz-intro-seen", "1");
    } catch {}

    setPhase("leaving");

    fadeTimer.current = setTimeout(() => {
      setPhase("done");
    }, 350);
  }, []);

  useEffect(() => {
    try {
      if (
        sessionStorage.getItem("qgenz-intro-seen") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setPhase("done");
        return;
      }
    } catch {}

    setPhase("playing");
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;

    loadingTimer.current = setTimeout(close, 10000);

    return () => {
      if (loadingTimer.current) clearTimeout(loadingTimer.current);
    };
  }, [phase, close]);

  useEffect(() => {
    return () => {
      if (playbackTimer.current) clearTimeout(playbackTimer.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, []);

  const onPlaying = () => {
    if (loadingTimer.current) clearTimeout(loadingTimer.current);

    if (!playbackTimer.current) {
      playbackTimer.current = setTimeout(close, 5000);
    }
  };

  const blocked = phase === "checking" || phase === "playing";

  return (
    <>
      <div inert={blocked}>{children}</div>

      {phase !== "done" && (
        <div
          role="dialog"
          aria-modal={blocked}
          aria-label="QGENZ DESIGN introduction"
          className={`fixed inset-0 z-[9999] overflow-hidden bg-[#202A44] transition-opacity duration-[350ms] ${
            phase === "leaving"
              ? "opacity-0 pointer-events-none"
              : "opacity-100"
          }`}
        >
          {phase === "playing" && (
            <video
              src="/videos/intro.mp4"
              autoPlay
              muted
              playsInline
              preload="auto"
              onPlaying={onPlaying}
              onEnded={close}
              onError={close}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}

          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/50 bg-[#202A44]/90 px-5 py-3 text-sm font-semibold text-white hover:bg-[#0057D9]"
          >
            Skip Intro
          </button>
        </div>
      )}
    </>
  );
}
