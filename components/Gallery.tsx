"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset, type Photo } from "@/lib/data";

export default function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="gallery">
        {photos.map((p, i) => (
          <figure key={p.file}>
            <button onClick={() => open(i)} aria-label={`Open photo: ${p.caption}`}>
              <img src={asset(`/img/photos/thumbs/${p.file}`)} alt={p.caption} loading="lazy" />
            </button>
            <figcaption>
              {p.caption}
              <span>{p.when}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("stage")) close();
        }}
      >
        {current && (
          <>
            <div className="stage">
              <img src={asset(`/img/photos/${current.file}`)} alt={current.caption} />
            </div>
            <div className="cap">
              {current.caption} · {current.when}
            </div>
          </>
        )}
        <button className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
        <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo">←</button>
        <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo">→</button>
      </dialog>
    </>
  );
}
