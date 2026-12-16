"use client";

import { useEffect, useRef, useState } from "react";

export type HeroView = { name: string; src: string; label: string };

// The featured render resolves left to right out of pixel blocks behind a scan line, like a render pass.
// The view buttons switch renders and replay the pass.
export default function HeroCanvas({ views }: { views: HeroView[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { src, label } = views[active];

  useEffect(() => {
    const cv = canvasRef.current, pct = pctRef.current;
    if (!cv || !pct) return;
    let raf = 0, timer = 0, cancelled = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const im = new Image();
    im.src = src;
    im.onload = () => {
      if (cancelled) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);

      // The render is shown exactly as rendered (no backdrop removal), fitted whole inside the stage.
      // Space the render doesn't cover is filled with a blurred, enlarged copy of it, so its own backdrop continues.
      const keyed = document.createElement("canvas");
      keyed.width = W * dpr; keyed.height = H * dpr;
      const k2 = keyed.getContext("2d")!;
      const cover = Math.max(keyed.width / im.width, keyed.height / im.height);
      const sw = keyed.width / cover, sh = keyed.height / cover;
      k2.filter = "blur(24px)";
      k2.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, -40, -40, keyed.width + 80, keyed.height + 80);
      k2.filter = "none";
      const fit = Math.min(keyed.width / im.width, keyed.height / im.height);
      const fw = im.width * fit, fh = im.height * fit;
      k2.drawImage(im, (keyed.width - fw) / 2, (keyed.height - fh) / 2, fw, fh);

      const cell = Math.max(8, Math.round(W / 64)), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const sm = document.createElement("canvas"); sm.width = cols; sm.height = rows;
      const sx = sm.getContext("2d")!; sx.drawImage(keyed, 0, 0, cols, rows);
      let px: Uint8ClampedArray;
      try { px = sx.getImageData(0, 0, cols, rows).data; } catch { ctx.drawImage(keyed, 0, 0, W, H); return; }
      const jitter = Array.from({ length: cols * rows }, () => Math.random() * .12);

      const draw = (f: number) => { // f = sweep position, 0..1.15
        ctx.clearRect(0, 0, W, H);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, (f - .12) * W), H); ctx.clip();
        ctx.drawImage(keyed, 0, 0, W, H); ctx.restore();
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const i = r * cols + c, k = i * 4, x = c / cols;
          if (px[k + 3] < 60) continue;
          if (x + jitter[i] < f - .12 || x - jitter[i] > f) continue;
          ctx.fillStyle = `rgb(${px[k]},${px[k + 1]},${px[k + 2]})`;
          ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1);
        }
        if (f < 1.12) { ctx.fillStyle = "#6B4BFF"; ctx.fillRect(Math.min(f, 1) * W - 1, 0, 2, H); }
        pct.textContent = String(Math.round(Math.min(1, f / 1.12) * 100)).padStart(3, "0");
      };

      if (still) return draw(1.15);
      const dur = 2000;
      draw(0);
      timer = window.setTimeout(() => {
        const t0 = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 2.2);
          draw(e * 1.15);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }, 300);
    };
    return () => { cancelled = true; cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [src]);

  return (
    <>
      <canvas ref={canvasRef} role="img" aria-label={label} />
      <div className="ro tl pass">Render pass <b ref={pctRef}>000</b>%</div>
      <div className="ro bl" role="group" aria-label="Render view">
        {views.map((v, i) => (
          <button key={v.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{v.name}</button>
        ))}
      </div>
    </>
  );
}
