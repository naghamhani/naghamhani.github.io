"use client";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import Reveal from "./Reveal";
import Stitch from "./Stitch";
import { medallion } from "../lib/stitches";

const EMAIL = "naghamhani20@gmail.com";
const LINK = "rounded-full border-[1.5px] border-paper/35 px-5 py-2.5 text-[15px] font-semibold text-paper transition hover:border-paper hover:bg-paper hover:text-ink-bg";

// Chapter 9. The same pattern as the opening, finished, with one thing to do.
export default function Closing() {
  const { t } = useI18n();
  const [clock, setClock] = useState("");
  const [pre, em] = t.contact.title;
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Amman" }) + " · Amman");
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="contact" className="on-dark cloth-dark relative flex min-h-[100svh] flex-col overflow-hidden text-paper">
      <div className="pointer-events-none absolute left-1/2 top-1/2 w-[min(96vh,150vw)] -translate-x-1/2 -translate-y-1/2 opacity-30">
        <Stitch fn={medallion} cols={45} rows={45} duration={2800} tone="dark" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgb(var(--ink-bg))_85%)]" aria-hidden="true" />

      <div className="wrap relative flex flex-1 flex-col items-center justify-center py-24 text-center lg:py-32">
        <Reveal as="p" className="mb-6 flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[.16em] text-paper/70">
          <span className="h-2 w-2 animate-pulse2 rounded-full bg-terracotta" /> 09 · Open to work
        </Reveal>
        <Reveal as="h2" className="max-w-[13ch] font-display text-[clamp(42px,8.4vw,132px)] font-medium leading-[.94] tracking-[-.04em]">{pre}<em className="italic text-ochre">{em}</em></Reveal>
        <Reveal as="p" delay={0.08} className="mt-7 max-w-[56ch] text-[clamp(15px,1.3vw,18px)] text-paper/75">{t.contact.lead}</Reveal>
        <Reveal delay={0.14} className="mt-10">
          <a href={`mailto:${EMAIL}`} className="group inline-flex items-center gap-3 font-display text-[clamp(21px,3.4vw,48px)] font-medium tracking-[-.02em] underline decoration-terracotta decoration-2 underline-offset-[10px] transition hover:text-ochre">
            {EMAIL} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </a>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="https://www.linkedin.com/in/naghamalhoubani/" target="_blank" rel="noopener" className={LINK}>{t.contact.linkedin}</a>
          <a href="https://github.com/naghamhani" target="_blank" rel="noopener" className={LINK}>{t.contact.github}</a>
          <a href="https://www.instagram.com/controversial_idiot/" target="_blank" rel="noopener" className={LINK}>{t.contact.instagram}</a>
          <a href={asset("/Nagham_Alhoubani_Resume_2026.pdf")} download className="rounded-full border-[1.5px] border-ochre px-5 py-2.5 text-[15px] font-semibold text-ochre transition hover:bg-ochre hover:text-ink-bg">Résumé ↓</a>
        </Reveal>
        <Reveal as="p" delay={0.26} className="mt-9 font-mono text-[12px] text-paper/50">{t.contact.loc}</Reveal>
      </div>

      <footer className="wrap relative flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5 border-t border-paper/10 py-6 text-[13px] text-paper/70">
        <button onClick={() => window.dispatchEvent(new Event("cmdk:open"))} className="flex items-center gap-2 font-mono text-[12px] text-paper/60 transition hover:text-ochre">
          <kbd className="rounded border border-paper/20 px-1.5 py-0.5">⌘K</kbd> to navigate
        </button>
        <span className="order-3 w-full text-center sm:order-none sm:w-auto">© {new Date().getFullYear()} · {t.footer.credit}</span>
        <span className="font-mono text-[12px] tabular-nums text-ochre">{clock}</span>
      </footer>
    </section>
  );
}
