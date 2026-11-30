"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset, type Photo } from "@/lib/data";

const INTERVAL_MS = 5500;

/** Cross-fading photo carousel: autoplay (paused on hover/focus/hidden tab), arrows, dots, keyboard and swipe. */
export default function Carousel({ photos }: { photos: Photo[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  const touchX = useRef<number | null>(null);
  const n = photos.length;

  const go = useCallback(
    (to: number) => {
      const next = (to + n) % n;
      setI(next);
      // Load the current and the following image lazily.
      setLoaded((s) => (s.has(next) && s.has((next + 1) % n) ? s : new Set([...s, next, (next + 1) % n])));
    },
    [n],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || n < 2) return;
    const t = setInterval(() => {
      if (!document.hidden) go(i + 1);
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, [i, paused, go, n]);

  const current = photos[i];

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Group photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div
        className="carousel-frame"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
          touchX.current = null;
        }}
      >
        {photos.map((p, k) =>
          loaded.has(k) ? (
            <img
              key={p.file}
              className={[k === i ? "on" : "", p.fit === "contain" ? "fit" : ""].join(" ").trim() || undefined}
              style={p.position ? { objectPosition: p.position } : undefined}
              src={asset(`/img/photos/${p.file}`)}
              srcSet={`${asset(`/img/photos/thumbs/${p.file}`)} 900w, ${asset(`/img/photos/${p.file}`)} 1800w`}
              sizes="(max-width: 1100px) 100vw, 1040px"
              alt={k === i ? `${p.caption}, ${p.when}` : ""}
              aria-hidden={k !== i}
              fetchPriority={k === 0 ? "high" : undefined}
            />
          ) : null,
        )}
      </div>

      <div className="carousel-bar">
        <span className="cap" aria-live="polite">
          {current.caption} · {current.when}
        </span>
        <div className="carousel-dots" role="group" aria-label="Choose photo">
          {photos.map((p, k) => (
            <button key={p.file} aria-label={`Photo ${k + 1}`} aria-current={k === i} onClick={() => go(k)} />
          ))}
        </div>
        <span className="count">
          {String(i + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
        </span>
        <button className="arrow" onClick={() => go(i - 1)} aria-label="Previous photo">←</button>
        <button className="arrow" onClick={() => go(i + 1)} aria-label="Next photo">→</button>
      </div>
    </section>
  );
}
