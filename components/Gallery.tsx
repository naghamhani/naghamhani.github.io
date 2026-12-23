"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import gallery from "../data/gallery.json";

const CATS = ["all", "award", "experience", "impact"] as const;
type Cat = (typeof CATS)[number];
const INITIAL = 12; // the rest sit behind "Show all"

function fmtDate(d?: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  return `${new Date(+y, +m - 1).toLocaleString("en", { month: "short" })} ${y}`;
}

export default function Gallery() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [filter, setFilter] = useState<Cat>("all");
  const [expanded, setExpanded] = useState(false);
  const [pre, em] = t.gallery.title;
  const shown = gallery
    .filter((g) => filter === "all" || g.cat === filter)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const all = shown.map((g) => ({ src: g.src, cap: { en: g.en, ar: g.ar }, video: g.video, date: g.date }));
  const items = expanded ? all : all.slice(0, INITIAL);
  return (
    <section id="gallery" className="wrap py-20 lg:py-32">
      <SectionHead index={t.gallery.index} kicker={t.gallery.kicker} meta="55 photos since 2021" />
      <Reveal as="h2" className="font-display text-[clamp(32px,4.8vw,66px)] font-medium leading-[1.02] tracking-[-.03em]">{pre}<em className="italic text-terracotta">{em}</em></Reveal>
      <Reveal as="p" delay={0.08} className="mt-4 max-w-[60ch] text-[clamp(15px,1.3vw,18px)] text-ink-2">{t.gallery.intro}</Reveal>
      <div className="my-8 flex flex-wrap items-center gap-2.5">
        {CATS.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-2 font-mono text-[13px] transition ${filter === c ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 text-ink-2 hover:border-ink"}`}>{t.gallery.filters[c]}</button>
        ))}
        <span className="ms-auto font-mono text-[12px] text-ink-3">{items.length} / {shown.length}</span>
      </div>
      <div className="masonry">
        {items.map((g, i) => (
          <figure key={g.src} className="group cursor-pointer" onClick={() => open(all, i)}>
            <div className="relative overflow-hidden rounded-xl bg-paper-2 shadow-[0_14px_30px_-24px_rgba(42,23,38,.7)]">
              <img src={asset(g.src)} alt={g.cap[lang]} loading="lazy" className="block w-full transition duration-700 group-hover:scale-[1.04]" />
              <span className="pointer-events-none absolute inset-0 bg-ink-bg/0 transition duration-500 group-hover:bg-ink-bg/15" />
              {g.video && (
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink-bg/65 text-lg text-white backdrop-blur-sm">▶</span>
                </span>
              )}
            </div>
            <figcaption className="mt-2 flex items-start gap-2 px-0.5 font-mono text-[11px] uppercase tracking-[.08em] text-ink-3">
              <span className="mt-[3px] h-px w-4 flex-none bg-terracotta/60" aria-hidden="true" />
              <span className="leading-snug">{g.cap[lang]}{g.date ? <span className="text-terracotta"> · {fmtDate(g.date)}</span> : null}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {shown.length > INITIAL && (
        <div className="mt-10 flex items-center gap-4">
          <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
          <button
            onClick={() => {
              if (expanded) document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
              setExpanded((e) => !e);
            }}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-paper px-6 py-3 font-mono text-[13px] font-medium transition hover:bg-ink hover:text-paper"
          >
            {expanded ? "Show fewer" : `Show all ${shown.length} photos`}
            <span aria-hidden="true" className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}>↓</span>
          </button>
          <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
