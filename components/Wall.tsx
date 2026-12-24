"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import Reveal from "./Reveal";
import gallery from "../data/gallery.json";

const CATS = ["all", "award", "experience", "impact"] as const;
type Cat = (typeof CATS)[number];
const sorted = [...gallery].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const toItem = (g: (typeof gallery)[number]) => ({ src: g.src, cap: { en: g.en, ar: g.ar }, video: g.video, date: g.date });
const ALL = sorted.map(toItem);
// Two drifting rows: every other photo, so each row spans all the years.
const ROWS = [sorted.filter((_, i) => i % 2 === 0), sorted.filter((_, i) => i % 2 === 1)];

function fmtDate(d?: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  return `${new Date(+y, +m - 1).toLocaleString("en", { month: "short" })} ${y}`;
}

// Chapter 6. A wall of photos drifting past, edge to edge; the full album
// opens underneath on request.
export default function Wall() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [album, setAlbum] = useState(false);
  const [filter, setFilter] = useState<Cat>("all");
  const [pre, em] = t.gallery.title;
  const shown = sorted.filter((g) => filter === "all" || g.cat === filter);
  const items = shown.map(toItem);
  return (
    <section id="gallery" className="overflow-hidden py-20 lg:py-32">
      <div className="wrap mb-10 grid gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <Reveal as="p" className="pixel-head mb-5 text-[11px] text-terracotta">06 · {t.gallery.kicker}</Reveal>
          <Reveal as="h2" className="font-display text-[clamp(34px,5.2vw,78px)] font-medium leading-[.98] tracking-[-.035em]">{pre}<em className="italic text-terracotta">{em}</em></Reveal>
        </div>
        <Reveal as="p" delay={0.06} className="max-w-[46ch] text-[clamp(15px,1.3vw,18px)] text-ink-2">{t.gallery.intro}</Reveal>
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        {ROWS.map((row, r) => (
          <div key={r} className="wall-row overflow-hidden">
            <div className={`marquee-track wall gap-4 lg:gap-5 ${r ? "rev" : ""}`}>
              {[...row, ...row].map((g, i) => (
                <button
                  key={i} type="button" tabIndex={i >= row.length ? -1 : 0} aria-hidden={i >= row.length}
                  onClick={() => open(ALL, sorted.indexOf(g))}
                  className={`group relative flex-none overflow-hidden rounded-[20px] ${r ? "h-[170px] sm:h-[220px] lg:h-[260px]" : "h-[210px] sm:h-[270px] lg:h-[330px]"}`}
                  aria-label={`Open photo: ${g.en}`}
                >
                  <img src={asset(g.src)} alt="" loading="lazy" className="h-full w-auto max-w-none transition duration-700 group-hover:scale-[1.05]" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#21142A]/90 to-transparent px-4 pb-3 pt-10 text-start font-mono text-[11px] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {g[lang]} <span className="text-ochre">· {fmtDate(g.date)}</span>
                  </span>
                  {g.video && <span className="absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#21142A]/70 text-sm text-white">▶</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="wrap mt-10 flex items-center gap-4">
        <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
        <button onClick={() => setAlbum((a) => !a)} aria-expanded={album} className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-paper px-6 py-3 font-mono text-[13px] font-medium transition hover:bg-ink hover:text-paper">
          {album ? "Close the album" : `Open the full album · ${sorted.length}`}
          <span aria-hidden="true" className={`transition-transform duration-300 ${album ? "rotate-180" : ""}`}>↓</span>
        </button>
        <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
      </div>

      {album && (
        <div className="wrap fade-up mt-10">
          <div className="mb-7 flex flex-wrap items-center gap-2.5">
            {CATS.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-2 font-mono text-[13px] transition ${filter === c ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 text-ink-2 hover:border-ink"}`}>{t.gallery.filters[c]}</button>
            ))}
            <span className="ms-auto font-mono text-[12px] text-ink-3">{shown.length} photos</span>
          </div>
          <div className="masonry">
            {shown.map((g, i) => (
              <figure key={g.src} className="group cursor-pointer" onClick={() => open(items, i)}>
                <div className="relative overflow-hidden rounded-xl bg-paper-2">
                  <img src={asset(g.src)} alt={g[lang]} loading="lazy" className="block w-full transition duration-700 group-hover:scale-[1.04]" />
                  {g.video && <span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#21142A]/65 text-lg text-white">▶</span></span>}
                </div>
                <figcaption className="mt-2 px-0.5 font-mono text-[11px] uppercase leading-snug tracking-[.08em] text-ink-3">{g[lang]}<span className="text-terracotta"> · {fmtDate(g.date)}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
