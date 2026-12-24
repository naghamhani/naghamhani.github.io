"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import gallery from "../data/gallery.json";
import { Head, Shapes } from "./Bits";
import Reveal from "./Reveal";


const CATS = ["all", "award", "experience", "impact"] as const;
type Cat = (typeof CATS)[number];
const sorted = [...gallery].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const toItem = (g: (typeof gallery)[number]) => ({ src: g.src, cap: { en: g.en, ar: g.ar }, video: g.video, date: g.date });
const ROWS = [sorted.filter((_, i) => i % 2 === 0), sorted.filter((_, i) => i % 2 === 1)];

function fmtDate(d?: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  return `${new Date(+y, +m - 1).toLocaleString("en", { month: "short" })} ${y}`;
}

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0"];
const FIRST = 12;

// Polaroids. Twelve to start, all of them on request.
export default function Gallery() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [all, setAll] = useState(false);
  const [filter, setFilter] = useState<Cat>("all");
  const list = sorted.filter((g) => filter === "all" || g.cat === filter);
  const shown = all ? list : list.slice(0, FIRST);
  const items = list.map(toItem);
  return (
    <section id="gallery" className="relative overflow-clip border-y-2 border-ink bg-grape-soft py-20 lg:py-28">
      <Shapes a="bg-lime" b="bg-orange" />
      <div className="wrap relative">
        <Head layout="center" tag="Photos" tone="bg-orange" note="tap a photo to open it">{t.gallery.title[0]}{t.gallery.title[1]}</Head>
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {CATS.map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`btn !h-10 !px-4 !text-[14px] ${filter === c ? "bg-sun" : "bg-paper"}`}>{t.gallery.filters[c]}</button>
          ))}
        </div>
        <div className="masonry">
          {shown.map((g, i) => (
            <Reveal as="button" data-fx="pop" delay={(i % 4) * 0.07} key={g.src} type="button" onClick={() => open(items, i)} className={`pop-sm lift block w-full bg-white p-2.5 pb-3 text-start ${TILT[i % TILT.length]}`} aria-label={`Open: ${g[lang]}`}>
              <span className="relative block overflow-hidden rounded-[10px] border-2 border-ink">
                <img src={asset(g.src)} alt="" loading="lazy" className="w-full object-cover" />
                {g.video && <span className="absolute inset-0 grid place-items-center bg-ink/25 text-[40px]" aria-hidden="true">▶️</span>}
              </span>
              <span className="note mt-2 block px-1 text-[18px] leading-tight sm:text-[20px]">{g[lang]}</span>
              <span className="mt-1 block px-1 font-mono text-[10.5px] text-ink-3">{fmtDate(g.date)}</span>
            </Reveal>
          ))}
        </div>
        {list.length > FIRST && (
          <div className="mt-8 text-center">
            <button onClick={() => setAll((a) => !a)} className="btn bg-sun">{all ? "Show fewer" : `Show all ${list.length} photos`} <span aria-hidden="true">{all ? "↑" : "↓"}</span></button>
          </div>
        )}
      </div>
    </section>
  );
}
