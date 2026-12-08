"use client";

import { useEffect, useRef, useState } from "react";

const two = (n: number) => String(n).padStart(2, "0");

// Project images in a grid. Clicking one opens it almost full screen; arrows or the keyboard step through the rest.
export default function Gallery({ images, tall }: { images: [string, string, string][]; tall?: boolean }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const n = images.length;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  // Never leave a modal open behind a page change: an open modal dialog blocks clicks on everything else.
  useEffect(() => {
    const d = dlg.current;
    return () => { if (d?.open) d.close(); };
  }, []);

  const step = (by: number) => setOpen(i => (i === null ? i : (i + by + n) % n));

  return (
    <>
      <div className={tall ? "gal tall" : "gal"}>
        {images.map(([full, small, c], k) => (
          <figure id={`v${k + 1}`} key={small}>
            <button type="button" className="zoom" onClick={() => setOpen(k)} aria-label={`Enlarge: ${c}`}>
              {/* the first image spans the full row, so it keeps the full-size file */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k === 0 && !tall ? full : small} alt={c} loading={k === 0 ? "eager" : "lazy"} decoding="async" />
            </button>
            <figcaption><span>{c}</span><span className="mute">{two(k + 1)} / {two(n)}</span></figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dlg}
        className="lb"
        aria-label="Image viewer"
        onClose={() => setOpen(null)}
        onClick={e => { if (e.target === e.currentTarget) setOpen(null); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {open !== null && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[open][0]} alt={images[open][2]} onClick={() => setOpen(null)} />
            <div className="lbbar">
              <span>{images[open][2]}</span>
              <span className="lbnav">
                {n > 1 && <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>}
                <b>{two(open + 1)} / {two(n)}</b>
                {n > 1 && <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>}
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" autoFocus>Close ✕</button>
              </span>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
