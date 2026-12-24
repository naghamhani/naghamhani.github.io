"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { CHAPTERS } from "../chapters";
import ThemeToggle from "./ThemeToggle";

// A quiet top bar, a full-screen chapter menu, and (on large screens) a
// rail of chapter marks down the right edge.
export default function Nav() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [onDark, setOnDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dark = Array.from(document.querySelectorAll<HTMLElement>("main .cloth-dark"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY, vh = window.innerHeight;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      // is the bar sitting over a dark chapter?
      setOnDark(dark.some((el) => { const r = el.getBoundingClientRect(); return r.top <= 36 && r.bottom >= 36 && r.width > window.innerWidth * 0.9; }));
      // the chapter crossing the middle of the screen
      let cur = CHAPTERS[0].id;
      for (const c of CHAPTERS) { const el = document.getElementById(c.id); if (el && el.getBoundingClientRect().top <= vh * 0.5) cur = c.id; }
      setActive(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = onDark || open; // light text over dark cloth
  const idx = CHAPTERS.findIndex((c) => c.id === active);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${light ? "over-dark" : ""} ${scrolled && !light ? "bg-paper/85 py-3 shadow-[0_1px_0_rgb(var(--ink)/.12)] backdrop-blur-md" : scrolled ? "py-3" : "py-5"}`}>
        <span ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-terracotta" />
        <div className="flex items-center justify-between gap-3 px-5 text-ink sm:px-8 lg:px-10">
          <a href="#top" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-3" aria-label="Nagham Alhoubani — home">
            <span className="grid h-10 w-10 flex-none place-items-center rounded-[11px] bg-terracotta pb-1 font-serif text-[22px] font-semibold text-white">ن</span>
            <span className="hidden min-w-0 flex-col leading-tight sm:flex">
              <span className="truncate font-display text-[17px] font-medium tracking-[-.01em]">Nagham Alhoubani</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[.16em] text-ink-3">{String(idx + 1).padStart(2, "0")} · {CHAPTERS[idx]?.label}</span>
            </span>
          </a>
          <div className="flex flex-none items-center gap-2.5">
            <ThemeToggle />
            <a href="#contact" onClick={() => setOpen(false)} className="hidden whitespace-nowrap rounded-full border-[1.5px] border-ink/70 px-5 py-2.5 text-[14.5px] font-semibold transition hover:bg-ink hover:text-paper sm:inline-block">{t.nav.cta}</a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="flex h-11 items-center gap-3 rounded-full bg-terracotta px-4 text-white transition hover:bg-terracotta-dk sm:px-5">
              <span className="hidden font-mono text-[12px] uppercase tracking-[.16em] sm:inline">{open ? "Close" : "Menu"}</span>
              <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
                <span className={`block h-0.5 w-full bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
                <span className={`block h-0.5 w-full bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* chapter menu */}
      <div className={`on-dark cloth-dark fixed inset-0 z-40 overflow-y-auto text-paper transition-[transform,visibility] duration-500 ${open ? "visible translate-y-0" : "invisible -translate-y-full"}`} aria-hidden={!open}>
        <div className="mx-auto grid min-h-full w-full max-w-container content-center gap-x-16 gap-y-8 px-5 pb-8 pt-24 sm:px-8 lg:grid-cols-[1.4fr_.6fr] lg:px-20">
          <ol className="flex flex-col">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} className="border-b border-paper/[.12]">
                <a href={`#${c.id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={`group flex items-baseline gap-4 py-2 transition-all duration-300 hover:ps-3 sm:gap-6 lg:py-2.5 ${active === c.id ? "text-ochre" : "hover:text-ochre"}`}>
                  <span className="w-6 flex-none font-mono text-[11.5px] tabular-nums text-paper/45">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(25px,4.3vh,46px)] font-medium leading-[1.12] tracking-[-.03em]">{c.label}</span>
                  <span className="ms-auto -translate-x-2 text-xl opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-5 lg:justify-end lg:pb-3">
            <button type="button" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); setTimeout(() => window.dispatchEvent(new Event("cmdk:open")), 120); }} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border-[1.5px] border-paper/25 px-4 text-start font-mono text-[13px] text-paper/75 transition hover:border-ochre hover:text-ochre">
              <span>Search &amp; quick actions</span>
              <span aria-hidden="true">⌕</span>
            </button>
            <p className="hidden font-mono text-[11.5px] uppercase leading-relaxed tracking-[.16em] text-paper/45 lg:block">{t.footer.tag}<br />Amman, Jordan</p>
          </div>
        </div>
      </div>

      {/* chapter rail */}
      <nav aria-label="Chapters" className={`fixed end-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 xl:flex ${onDark ? "over-dark" : ""}`}>
        {CHAPTERS.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="group flex items-center gap-2.5 py-[5px]" aria-label={c.label} aria-current={active === c.id}>
            <span className="rounded bg-ink px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[.12em] text-paper opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">{c.label}</span>
            <span className={`block h-[9px] w-[9px] rotate-45 rounded-[2px] transition-all duration-300 ${active === c.id ? "scale-125 bg-terracotta" : "bg-ink/25 group-hover:bg-ink"}`} />
          </a>
        ))}
      </nav>
    </>
  );
}
