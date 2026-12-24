"use client";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "../chapters";

const MAIN = ["work", "about", "experience", "projects", "gallery"];
const LINKS = CHAPTERS.filter((c) => MAIN.includes(c.id));

// A floating pill. On phones the links fold into a drop-down card.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const on = () => { const max = document.documentElement.scrollHeight - window.innerHeight; if (bar.current) bar.current.style.scale = `${max > 0 ? window.scrollY / max : 0} 1`; };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <span ref={bar} className="fixed inset-x-0 top-0 h-[5px] origin-left bg-pink" style={{ scale: "0 1" }} aria-hidden="true" />
      <nav className="pop-sm mx-auto flex max-w-[940px] items-center justify-between gap-2 !rounded-full bg-paper py-1.5 pe-1.5 ps-2" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Nagham Alhoubani, back to top">
          <span className="grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink bg-pink pb-1 text-[21px] font-bold">ن</span>
          <span className="font-display text-[16px] font-extrabold tracking-[-.01em]">Nagham</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((c) => (
            <li key={c.id}><a href={`#${c.id}`} className="navlink rounded-full px-3.5 py-2 text-[14.5px] font-semibold">{c.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <button onClick={() => window.dispatchEvent(new Event("cmdk:open"))} className="hidden h-10 items-center gap-1.5 rounded-full border-2 border-ink/25 px-3 font-mono text-[11.5px] transition hover:border-ink sm:inline-flex" aria-label="Search and quick actions">⌘K</button>
          <a href="#contact" data-confetti className="inline-flex h-10 items-center rounded-full border-[2.5px] border-ink bg-ink px-4 font-display text-[14px] font-bold text-paper transition hover:bg-pink hover:text-ink">Say hi 👋</a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink bg-sun text-[18px] font-bold md:hidden">{open ? "✕" : "☰"}</button>
        </div>
      </nav>
      {open && (
        <ul className="pop fade-up mx-auto mt-2 max-w-[940px] bg-paper p-2 md:hidden">
          {CHAPTERS.filter((c) => c.id !== "top").map((c, i) => (
            <li key={c.id}><a href={`#${c.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[19px] font-extrabold transition hover:bg-sun">{c.label}<span className="font-mono text-[11px] font-medium text-ink-3">{String(i + 1).padStart(2, "0")}</span></a></li>
          ))}
          <li><button onClick={() => { setOpen(false); setTimeout(() => window.dispatchEvent(new Event("cmdk:open")), 120); }} className="mt-1 flex w-full items-center justify-between rounded-2xl border-2 border-ink/20 px-4 py-3 text-start text-[14.5px] font-semibold">Search & quick actions <span aria-hidden="true">⌕</span></button></li>
        </ul>
      )}
    </header>
  );
}
