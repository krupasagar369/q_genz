"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export default function VideoIntro({
  children,
}: {
  children: ReactNode;
}) {
  const [phase, setPhase] = useState<
    "checking" | "playing" | "leaving" | "done"
  >("checking");

  const [videoSrc, setVideoSrc] = useState("");
  const [ready, setReady] = useState(false);

  const finished = useRef(false);
  const started = useRef(false);
  const playRequested = useRef(false);

  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stallTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hardTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    if (finished.current) return;
    finished.current = true;

    for (const timer of [
      loadingTimer,
      playbackTimer,
      stallTimer,
      hardTimer,
    ]) {
      if (timer.current) clearTimeout(timer.current);
    }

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

    const isMobile = window.matchMedia(
      "(max-width: 767px), (max-width: 1024px) and (orientation: portrait)"
    ).matches;

    setVideoSrc(
      isMobile
        ? "/videos/phnintro.mp4"
        : "/videos/intro.mp4"
    );

    setPhase("playing");

    loadingTimer.current = setTimeout(close, 8000);
    hardTimer.current = setTimeout(close, 25000);

    return () => {
      for (const timer of [
        loadingTimer,
        playbackTimer,
        stallTimer,
        hardTimer,
        fadeTimer,
      ]) {
        if (timer.current) clearTimeout(timer.current);
      }
    };
  }, [close]);

  useEffect(() => {
    if (phase === "done") return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKey);
    };
  }, [phase, close]);

  const tryStartPlayback = (video: HTMLVideoElement, force = false) => {
    if (finished.current || playRequested.current) return;

    const bufferedSeconds = video.buffered.length > 0
      ? video.buffered.end(0)
      : 0;

    const targetBuffer = Number.isFinite(video.duration)
      ? Math.min(2, video.duration)
      : 2;

    if (video.readyState >= 3 && (force || bufferedSeconds >= targetBuffer - 0.05)) {
      playRequested.current = true;
      video.muted = true;

      video.play().catch(() => {
        playRequested.current = false;
      });
    }
  };

  const handlePlaying = () => {
    if (finished.current) return;

    if (loadingTimer.current) clearTimeout(loadingTimer.current);
    if (stallTimer.current) clearTimeout(stallTimer.current);

    setReady(true);

    if (!started.current) {
      started.current = true;
    }
  };

  const handleWaiting = () => {
    if (!started.current || finished.current) return;

    if (stallTimer.current) clearTimeout(stallTimer.current);
    stallTimer.current = setTimeout(close, 5000);
  };

  return (
    <>
      <noscript>
        <style>{".qgenz-intro-overlay { display: none !important; }"}</style>
      </noscript>

      <div inert={phase === "playing" || phase === "leaving"}>
        {children}
      </div>

      {phase !== "done" && (
        <div
          role="dialog"
          aria-label="QGENZ DESIGN introduction"
          aria-modal={phase !== "leaving"}
          className={`qgenz-intro-overlay fixed inset-0 z-[9999] overflow-hidden bg-white transition-opacity duration-[350ms] ${
            phase === "leaving"
              ? "opacity-0 pointer-events-none"
              : "opacity-100"
          }`}
        >
          {!ready && (
  <picture className="absolute inset-0 block h-full w-full">
    <source
      media="(max-width: 767px), (max-width: 1024px) and (orientation: portrait)"
      srcSet="/videos/phnintro-poster.jpg"
    />
    <img
      src="/videos/intro-poster.jpg"
      alt=""
      fetchPriority="high"
      loading="eager"
      className="h-full w-full object-cover object-center"
    />
  </picture>
)}

          {(phase === "playing" || phase === "leaving") && videoSrc && (
            <video
              src={videoSrc}
              poster={videoSrc === "/videos/phnintro.mp4" ? "/videos/phnintro-poster.jpg" : "/videos/intro-poster.jpg"}
              muted
              playsInline
              preload="auto"
              onProgress={(e) => tryStartPlayback(e.currentTarget)}
              onLoadedData={(e) => tryStartPlayback(e.currentTarget)}
              onCanPlay={(e) => tryStartPlayback(e.currentTarget)}
              onCanPlayThrough={(e) => tryStartPlayback(e.currentTarget, true)}
              onPlaying={handlePlaying}
              onWaiting={handleWaiting}
              onEnded={close}
              onError={close}
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/50 bg-[#202A44] px-5 py-3 text-sm font-semibold text-white"
          >
            Skip Intro
          </button>
        </div>
      )}
    </>
  );
}



