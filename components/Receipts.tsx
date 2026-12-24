"use client";
import { useMemo, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { credentials } from "../data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const CATS = ["all", "data", "award", "impact"] as const;
type Cat = (typeof CATS)[number];

// Chapter 7. The number on one side, and a shelf you pull sideways on the other.
export default function Receipts() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [filter, setFilter] = useState<Cat>("all");
  const shelf = useRef<HTMLDivElement>(null);
  const shown = useMemo(
    () => credentials.filter((c) => filter === "all" || c.cat === filter).sort((a, b) => (b.sort || b.date * 100) - (a.sort || a.date * 100)),
    [filter]
  );
  const slide = (d: number) => shelf.current?.scrollBy({ left: d * shelf.current.clientWidth * 0.8, behavior: "smooth" });
  const pick = (c: Cat) => { setFilter(c); shelf.current?.scrollTo({ left: 0 }); };
  const arrow = "grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-ink text-lg transition hover:bg-ink hover:text-paper";
  return (
    <section id="credentials" className="border-y border-ink/10 bg-paper-2/60 py-20 lg:py-32">
      <div className="grid gap-y-10 lg:grid-cols-[minmax(0,.42fr)_minmax(0,.58fr)] lg:items-center">
        <div className="px-5 sm:px-8 lg:pe-10 lg:ps-20">
          <Reveal as="p" className="pixel-head mb-4 text-[11px] text-terracotta">07 · {t.credentials.kicker}</Reveal>
          <Reveal className="font-display text-[clamp(120px,17vw,250px)] font-medium italic leading-[.8] tracking-[-.06em] text-terracotta"><CountUp value="88" /></Reveal>
          <Reveal as="h2" delay={0.05} className="mt-5 font-display text-[clamp(30px,3.6vw,54px)] font-medium leading-[1] tracking-[-.03em]">{t.credentials.title}</Reveal>
          <Reveal as="p" delay={0.1} className="mt-4 max-w-[44ch] text-[15.5px] text-ink-2">{t.credentials.intro}</Reveal>
          <Reveal delay={0.14} className="mt-7 flex flex-wrap gap-2.5">
            {CATS.map((c) => (
              <button key={c} onClick={() => pick(c)} className={`rounded-full border px-4 py-2 font-mono text-[13px] transition ${filter === c ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper text-ink-2 hover:border-ink"}`}>{t.credentials.filters[c]}</button>
            ))}
          </Reveal>
          <div className="mt-8 hidden items-center gap-3 lg:flex">
            <button onClick={() => slide(-1)} aria-label="Earlier cards" className={arrow}>←</button>
            <button onClick={() => slide(1)} aria-label="More cards" className={arrow}>→</button>
            <span className="ms-2 font-mono text-[12px] text-ink-3">{shown.length} cards · a series counts as one</span>
          </div>
        </div>

        <div ref={shelf} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:gap-5 lg:pe-20 lg:ps-2">
          {shown.map((c) => {
            const cover = c.cover || c.img || "";
            const items = c.set ? c.set : [{ src: c.img, cap: { en: `${c.title.en} — ${c.issuer.en}`, ar: `${c.title.ar} — ${c.issuer.ar}` } }];
            const cls = "group relative flex w-[68vw] flex-none snap-start flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-paper text-start transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_46px_-34px_rgba(36,22,42,.45)] sm:w-[300px]";
            const body = (
              <>
                {c.badge && <span className="absolute end-3 top-3 z-10 grid h-7 min-w-7 place-items-center rounded-full bg-terracotta px-2 font-mono text-[13px] text-white">{c.badge}</span>}
                <span className="absolute start-3 top-3 z-10 rounded-full bg-[#21142A]/70 px-2.5 py-1 font-mono text-[11px] text-white">{c.date}</span>
                {c.doc
                  ? <span className="flex aspect-[4/3] w-full items-center justify-center bg-white font-mono text-[13px] uppercase tracking-wide text-[#54425C]">.{c.doc}</span>
                  : <img src={asset(cover)} alt="" loading="lazy" className="aspect-[4/3] w-full bg-white object-contain transition duration-500 group-hover:scale-105" />}
                <span className="flex flex-1 flex-col gap-1.5 p-5 text-[12.5px] text-ink-2">
                  <strong className="font-display text-[17px] font-medium leading-snug tracking-[-.01em] text-ink">{c.title[lang]}</strong>
                  {c.issuer[lang]}{c.set ? ` · ${t.ui.viewAll} →` : ""}
                </span>
              </>
            );
            return c.href
              ? <a key={c.title.en} href={asset(c.href)} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
              : <button key={c.title.en} onClick={() => open(items, 0)} className={cls}>{body}</button>;
          })}
        </div>
      </div>
    </section>
  );
}
