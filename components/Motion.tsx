"use client";
import { useEffect, useRef } from "react";

const BITS = ["✦", "💖", "⭐", "🎉", "✨", "👋"];

// All the movement that follows the visitor: parallax on [data-parallax],
// cards that lean toward the pointer, a cursor ring, tickers that lean with
// scroll speed, and a little burst on [data-confetti] clicks.
export default function Motion() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = document.documentElement;
    let raf = 0, lastY = window.scrollY, vel = 0;

    const frame = () => {
      raf = 0;
      const y = window.scrollY;
      vel += (y - lastY - vel) * 0.3;
      lastY = y;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const sec = el.closest("section");
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.bottom < -300 || r.top > window.innerHeight + 300) return;
        const d = -r.top;
        const py = parseFloat(el.dataset.parallax || "0"), px = parseFloat(el.dataset.px || "0");
        el.style.translate = `${(d * px).toFixed(1)}px ${(d * py).toFixed(1)}px`;
      });
      root.style.setProperty("--skew", `${Math.max(-9, Math.min(9, vel * 0.3)).toFixed(2)}deg`);
      if (Math.abs(vel) > 0.2) raf = requestAnimationFrame(frame);
      else root.style.setProperty("--skew", "0deg");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let cur: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const el = t?.closest?.<HTMLElement>(".lift") ?? null;
      if (el !== cur) { if (cur) cur.style.transform = ""; cur = el; }
      if (el) {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translate(-3px,-3px) scale(1.02)`;
      }
      if (ring.current) {
        ring.current.style.translate = `${e.clientX}px ${e.clientY}px`;
        ring.current.style.opacity = "1";
        ring.current.dataset.on = t?.closest?.("a, button") ? "1" : "0";
      }
    };
    const onOut = () => { if (cur) cur.style.transform = ""; cur = null; if (ring.current) ring.current.style.opacity = "0"; };
    if (fine) { window.addEventListener("pointermove", onMove, { passive: true }); document.addEventListener("pointerleave", onOut); }

    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.("[data-confetti]")) return;
      for (let i = 0; i < 16; i++) {
        const s = document.createElement("span");
        const a = (i / 16) * Math.PI * 2, d = 70 + Math.random() * 90;
        s.className = "confetti";
        s.textContent = BITS[i % BITS.length];
        s.style.left = `${e.clientX}px`;
        s.style.top = `${e.clientY}px`;
        s.style.setProperty("--dx", `${(Math.cos(a) * d).toFixed(0)}px`);
        s.style.setProperty("--dy", `${(Math.sin(a) * d - 40).toFixed(0)}px`);
        s.style.setProperty("--dr", `${(Math.random() * 360 - 180).toFixed(0)}deg`);
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 1000);
      }
    };
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onOut);
      window.removeEventListener("click", onClick);
    };
  }, []);
  return <div id="cursor" ref={ring} aria-hidden="true" />;
}
