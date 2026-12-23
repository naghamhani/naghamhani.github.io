"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { NAV } from "../data";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const secs = NAV.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => Boolean(s));
    if (!secs.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  // Re-trigger section animations when their nav link is clicked.
  const replay = (id: string) => {
    const evt = id === "hero" ? "hero:replay" : id === "manifesto" ? "manifesto:replay" : null;
    if (evt) setTimeout(() => window.dispatchEvent(new Event(evt)), 120);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-paper/85 py-3.5 shadow-[0_1px_0_rgb(var(--ink)/.12)] backdrop-blur-md" : "py-7"}`}>
      {/* reading progress */}
      <span ref={bar} aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-terracotta transition-opacity duration-300 rtl:origin-right ${scrolled ? "opacity-100" : "opacity-0"}`} />
      <div className="mx-auto flex max-w-container items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8 lg:px-[72px]">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 font-semibold sm:gap-4" aria-label="Nagham Alhoubani — home">
          <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-terracotta pb-0.5 font-display text-lg text-white sm:h-11 sm:w-11 sm:text-[22px]">ن</span>
          <span className="min-w-0 truncate text-[15px] sm:whitespace-nowrap sm:text-[18px]">Nagham&nbsp;Alhoubani</span>
        </a>
        <nav className="hidden items-center gap-6 text-[15px] font-medium xl:flex 2xl:gap-7 2xl:text-[16px]" aria-label="Primary">
          {NAV.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => replay(id)} className={`relative transition-colors after:absolute after:-bottom-1.5 after:start-0 after:h-[1.5px] after:bg-terracotta after:transition-all ${active === id ? "text-ink after:w-full" : "text-ink-2 after:w-0 hover:text-ink hover:after:w-full"}`}>{(t.nav as Record<string, string>)[id]}</a>
          ))}
        </nav>
        <div className="flex flex-none items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden whitespace-nowrap rounded-full border-[1.5px] border-ink px-5 py-2 text-[15px] font-semibold transition hover:bg-ink hover:text-paper sm:inline-block xl:hidden 2xl:inline-block">{t.nav.cta}</a>
          <button className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 p-2 xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span className={`block h-0.5 w-6 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink transition ${open ? "-translate-y-0 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <div className={`fixed inset-0 -z-10 flex flex-col justify-center gap-1.5 overflow-y-auto bg-paper px-8 py-24 transition-transform duration-500 xl:hidden ${open ? "translate-y-0" : "-translate-y-full"}`}>
        {NAV.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => { setOpen(false); replay(id); }} className="flex-none border-b border-ink/10 py-1.5 font-display text-[28px] hover:text-terracotta sm:py-2 sm:text-4xl">{(t.nav as Record<string, string>)[id]}</a>
        ))}
      </div>
    </header>
  );
}
