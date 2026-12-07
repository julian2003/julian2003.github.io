"use client";

import { useEffect, useRef } from "react";

// The F1 render resolves left to right out of pixel blocks behind a scan line, like a render pass.
// The grey studio backdrop is keyed out so the car sits on the dot grid.
export default function HeroCanvas({ src, label }: { src: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLElement>(null);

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
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);

      const keyed = document.createElement("canvas");
      keyed.width = W * dpr; keyed.height = H * dpr;
      const k2 = keyed.getContext("2d")!;
      k2.drawImage(im, 0, 0, keyed.width, keyed.height);
      try {
        const d = k2.getImageData(0, 0, keyed.width, keyed.height), a = d.data;
        for (let k = 0; k < a.length; k += 4) {
          const r = a[k], g = a[k + 1], b = a[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          const sat = mx ? (mx - mn) / mx : 0, l = (r + g + b) / 3;
          if (sat < .14 && l < 214) a[k + 3] = Math.max(0, Math.min(255, (168 - l) / 46 * 255));
        }
        k2.putImageData(d, 0, 0);
      } catch { /* pixel access blocked: keep the plain render */ }

      const cell = Math.max(8, Math.round(W / 64)), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const sm = document.createElement("canvas"); sm.width = cols; sm.height = rows;
      const sx = sm.getContext("2d")!; sx.drawImage(keyed, 0, 0, cols, rows);
      let px: Uint8ClampedArray;
      try { px = sx.getImageData(0, 0, cols, rows).data; } catch { ctx.drawImage(im, 0, 0, W, H); return; }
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
    </>
  );
}
