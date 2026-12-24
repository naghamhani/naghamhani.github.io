"use client";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { CHAPTERS } from "../chapters";
import ThemeToggle from "./ThemeToggle";
import Wins from "./Wins";
import Profile from "./Profile";
import Path from "./Path";
import Projects from "./Projects";
import Wall from "./Wall";
import Receipts from "./Receipts";
import Writing from "./Writing";
import Closing from "./Closing";

const VIEWS: Record<string, ComponentType> = { work: Wins, about: Profile, experience: Path, projects: Projects, gallery: Wall, credentials: Receipts, writing: Writing, contact: Closing };
const LIST = CHAPTERS.filter((c) => VIEWS[c.id]);
const BTN = "grid h-11 w-11 flex-none place-items-center rounded-full border border-ink/25 text-[16px] text-ink transition hover:bg-ink hover:text-paper";

// A chapter opens over the home board as a full-screen sheet. The address
// hash says which one, so links, the back button and ⌘K all just work.
export default function Sheet() {
  const [id, setId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => { const h = window.location.hash.slice(1); setId(VIEWS[h] ? h : null); };
    read();
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    return () => { window.removeEventListener("hashchange", read); window.removeEventListener("popstate", read); };
  }, []);

  const close = useCallback(() => {
    window.history.pushState(null, "", window.location.pathname + window.location.search);
    setId(null);
  }, []);

  useEffect(() => {
    if (!id) return;
    document.body.style.overflow = "hidden";
    ref.current?.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      // let the lightbox, the essay reader and the palette take Escape first
      if (e.key === "Escape" && !document.querySelector("#cmdk-overlay, .fixed.z-\\[100\\]")) close();
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [id, close]);

  if (!id) return null;
  const View = VIEWS[id];
  const i = LIST.findIndex((c) => c.id === id);
  const prev = LIST[(i - 1 + LIST.length) % LIST.length];
  const next = LIST[(i + 1) % LIST.length];
  const n = String(CHAPTERS.findIndex((c) => c.id === id) + 1).padStart(2, "0");
  return (
    <div key={id} ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={LIST[i].label} className="sheet-in fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper outline-none">
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-ink/10 bg-paper/85 px-3 py-2.5 backdrop-blur-md sm:px-5">
        <button onClick={close} className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/25 px-4 text-[14px] font-semibold transition hover:bg-ink hover:text-paper"><span aria-hidden="true">←</span> Home</button>
        <p className="min-w-0 truncate font-mono text-[11.5px] uppercase tracking-[.16em] text-ink-2"><span className="text-terracotta">{n}</span> · {LIST[i].label}</p>
        <div className="flex flex-none items-center gap-2">
          <a href={`#${prev.id}`} className={`${BTN} hidden sm:grid`} aria-label={`Previous: ${prev.label}`}>←</a>
          <a href={`#${next.id}`} className={`${BTN} hidden sm:grid`} aria-label={`Next: ${next.label}`}>→</a>
          <ThemeToggle />
          <button onClick={close} className={BTN} aria-label="Close">✕</button>
        </div>
      </header>
      <View />
      <a href={`#${next.id}`} className="group flex items-center justify-between gap-6 border-t border-ink/10 bg-paper-2 px-5 py-10 transition hover:bg-terracotta hover:text-white sm:px-8 lg:px-20 lg:py-14">
        <span>
          <span className="block font-mono text-[11.5px] uppercase tracking-[.16em] opacity-70">Next</span>
          <span className="mt-1 block font-display text-[clamp(30px,5vw,72px)] font-medium leading-none tracking-[-.035em]">{next.label}</span>
        </span>
        <span aria-hidden="true" className="font-display text-[clamp(34px,5vw,72px)] transition-transform duration-300 group-hover:translate-x-3">→</span>
      </a>
    </div>
  );
}
