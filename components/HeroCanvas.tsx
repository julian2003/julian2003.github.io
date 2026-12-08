"use client";

import { useEffect, useRef, useState } from "react";

// backdrop: "light" for the studio render (grey floor), "dark" for the viewport renders (flat dark grey).
export type HeroView = { name: string; src: string; label: string; backdrop: "light" | "dark" };

// The F1 render resolves left to right out of pixel blocks behind a scan line, like a render pass.
// The backdrop is keyed out so the car sits on the dot grid. The view buttons switch renders and replay the pass.
export default function HeroCanvas({ views }: { views: HeroView[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { src, label, backdrop } = views[active];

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
        const w = keyed.width, h = keyed.height, n = w * h;
        const bg = (a[0] + a[1] + a[2]) / 3; // top-left pixel is always backdrop
        // Alpha for a backdrop pixel: the light studio floor fades out as it brightens (shadows stay),
        // the dark viewport backdrop fades out as it darkens.
        const alpha = (l: number) => backdrop === "light"
          ? Math.max(0, Math.min(255, (150 - l) / 50 * 255))
          : Math.max(0, Math.min(255, (l - bg - 25) / 30 * 255));
        const isBackdrop = (p: number) => {
          const k = p * 4, r = a[k], g = a[k + 1], b = a[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          const sat = mx ? (mx - mn) / mx : 0;
          return sat < (backdrop === "light" ? .14 : .2) && alpha((r + g + b) / 3) < 250;
        };
        // Flood-fill from the image border so only backdrop connected to the edges is removed.
        // Grey highlights inside the car (reflections, clay faces) are enclosed by the model and stay solid.
        const seen = new Uint8Array(n), queue = new Int32Array(n);
        let head = 0, tail = 0;
        const push = (p: number) => { if (!seen[p] && isBackdrop(p)) { seen[p] = 1; queue[tail++] = p; } };
        for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
        for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
        while (head < tail) {
          const p = queue[head++], x = p % w;
          if (x > 0) push(p - 1);
          if (x < w - 1) push(p + 1);
          if (p >= w) push(p - w);
          if (p < n - w) push(p + w);
        }
        for (let p = 0; p < n; p++) if (seen[p]) { const k = p * 4; a[k + 3] = alpha((a[k] + a[k + 1] + a[k + 2]) / 3); }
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
  }, [src, backdrop]);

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
