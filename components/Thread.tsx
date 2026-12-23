"use client";
import { useEffect, useRef } from "react";

// A running stitch down the left margin that fills in as you scroll, led by a needle.
export default function Thread() {
  const fill = useRef<HTMLDivElement>(null);
  const needle = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (fill.current) fill.current.style.height = `${p * 100}%`;
      if (needle.current) needle.current.style.top = `${p * 100}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-10 start-9 top-24 z-40 hidden w-[2px] lg:block" aria-hidden="true">
      <div className="stitch-rail absolute inset-0 text-ink/15" />
      <div ref={fill} className="stitch-rail absolute inset-x-0 top-0 text-terracotta" style={{ height: 0 }} />
      <div ref={needle} className="absolute start-1/2" style={{ top: 0 }}>
        <svg width="12" height="34" viewBox="0 0 12 34" className="-translate-x-1/2 -translate-y-1 text-ink" fill="none">
          <path d="M6 33 L3.6 9 Q3.2 2 6 1 Q8.8 2 8.4 9 Z" fill="currentColor" />
          <ellipse cx="6" cy="6" rx="1" ry="2.6" fill="rgb(var(--paper))" />
        </svg>
      </div>
    </div>
  );
}
