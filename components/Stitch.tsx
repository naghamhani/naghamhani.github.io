"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "../theme";
import type { StitchFn } from "../lib/stitches";

// Thread colours by index (see lib/stitches.ts). Index 5 is a faint "unstitched" mark.
const THREADS = {
  light: ["", "#C7295E", "#D98E1F", "#7A1B3F", "#2A1726", "rgba(42,23,38,.13)"],
  dark: ["", "#E8497F", "#EDB255", "#B03A68", "#F7EDE7", "rgba(247,237,231,.14)"],
};

interface StitchProps {
  fn: StitchFn;
  rows: number;
  /** Fixed column count: the pattern scales to the box width (or to `cell` if given). */
  cols?: number;
  /** Cell size in px. Without `cols`, the pattern repeats to fill the width. */
  cell?: number;
  order?: "radial" | "rows" | "cols";
  duration?: number;
  delay?: number;
  /** "dark" forces the bright threads, for surfaces that are always dark. */
  tone?: "auto" | "dark";
  className?: string;
  onCount?: (n: number) => void;
}

// Draws a cross-stitch pattern on a canvas and stitches it in, one X at a time,
// the first time it scrolls into view.
export default function Stitch({ fn, rows, cols, cell, order = "radial", duration = 1600, delay = 0, tone = "auto", className = "", onCount }: StitchProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const state = useRef({ started: false, done: false });
  const { isDark } = useTheme();

  useEffect(() => {
    const el = wrap.current, c = cv.current;
    if (!el || !c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const pal = THREADS[tone === "dark" || isDark ? "dark" : "light"];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, timer = 0, s = 0, ox = 0, drawn = 0, lastW = -1;
    let list: [number, number, number][] = [];

    const drawOne = ([x, y, v]: [number, number, number]) => {
      const px = ox + x * s, py = y * s, p = s * 0.15;
      ctx.lineCap = "round";
      ctx.strokeStyle = pal[v];
      if (v === 5) {
        ctx.lineWidth = Math.max(1, s * 0.12);
        ctx.beginPath(); ctx.moveTo(px + p, py + p); ctx.lineTo(px + s - p, py + s - p);
        ctx.moveTo(px + p, py + s - p); ctx.lineTo(px + s - p, py + p); ctx.stroke();
        return;
      }
      ctx.lineWidth = Math.max(1.2, s * 0.25);
      // under stitch, slightly uneven like real thread
      ctx.globalAlpha = 0.6 + ((x * 7 + y * 13) % 5) * 0.06;
      ctx.beginPath(); ctx.moveTo(px + p, py + s - p); ctx.lineTo(px + s - p, py + p); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(px + p, py + p); ctx.lineTo(px + s - p, py + s - p); ctx.stroke();
    };
    const drawTo = (n: number) => { for (; drawn < n && drawn < list.length; drawn++) drawOne(list[drawn]); };

    const layout = () => {
      const w = cols && cell ? cols * cell : el.clientWidth;
      if (!w || w === lastW) return;
      lastW = w;
      const nc = cols ?? Math.max(1, Math.floor(w / (cell || 10)));
      s = cols && !cell ? w / cols : cell || 10;
      ox = cols ? 0 : Math.floor((w - nc * s) / 2);
      const h = s * rows;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      list = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < nc; x++) { const v = fn(x, y, nc, rows); if (v) list.push([x, y, v]); }
      if (order === "radial") {
        const cx = (nc - 1) / 2, cy = (rows - 1) / 2;
        list.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
      } else if (order === "cols") list.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      if (onCount) onCount(list.filter((l) => l[2] !== 5).length);
      drawn = 0;
      if (state.current.done || reduce) drawTo(list.length);
    };

    const run = () => {
      if (state.current.done || reduce) { drawTo(list.length); state.current.done = true; return; }
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        drawTo(Math.ceil((1 - Math.pow(1 - p, 2)) * list.length));
        if (p < 1) raf = requestAnimationFrame(tick); else state.current.done = true;
      };
      raf = requestAnimationFrame(tick);
    };

    layout();
    const ro = new ResizeObserver(() => layout());
    ro.observe(el);
    let io: IntersectionObserver | null = null;
    if (state.current.started) run();
    else {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        state.current.started = true;
        timer = window.setTimeout(run, delay);
      }, { threshold: 0.1 });
      io.observe(el);
    }
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); io?.disconnect(); };
  }, [fn, rows, cols, cell, order, duration, delay, tone, isDark, onCount]);

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      <canvas ref={cv} className="block max-w-full" />
    </div>
  );
}
