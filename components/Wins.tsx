"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { projects, featured } from "../data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";

const isAward = (c: string) => /place/i.test(c);
// One photo per podium finish, in the order they appear in the data.
const PHOTOS = ["img/me-with-first-place-winning-check.jpg", "img/hakeem-solo-win-photo-with-ceo-of-ehs-and-marw.jpg", "img/second-place-tahalouf-al-emarate.jpg", "img/dsc07036.jpg"];

// Chapter 2. One stage, five stories: pick a finish and it takes the stage.
export default function Wins() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [i, setI] = useState(0);
  const [pre, em] = t.work.title;
  const items = [
    ...projects.filter((p) => isAward(p.cat.en)).map((p, k) => ({ big: (p.cat.en.match(/\d(st|nd|rd|th)/i) || [""])[0], meta: `Place · ${p.year}`, h: p.h[lang], p: p.p[lang], chips: p.s.split(" · "), img: PHOTOS[k] })),
    { big: "Capstone", meta: t.work.featuredBadge, h: t.work.featuredTitle, p: t.work.featuredBody, chips: t.work.featuredKicker.split(" · "), img: featured.img },
  ];
  const it = items[i];
  return (
    <section id="work" className="wrap py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="pixel-head mb-4 text-[11px] text-terracotta">02 · {t.work.kicker}</p>
          <h2 className="max-w-[16ch] font-display text-[clamp(34px,5vw,76px)] font-medium leading-[.98] tracking-[-.035em]">{pre}<em className="text-terracotta">{em}</em></h2>
        </div>
        <p className="max-w-[36ch] text-[15.5px] text-ink-2">Four podium finishes since 2024, and the research they grew out of.</p>
      </div>

      <div className="mt-9 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <button key={it.img} type="button" onClick={() => open([{ src: it.img, cap: it.h }], 0)} className="fade-up group relative block h-[300px] overflow-hidden rounded-[28px] sm:h-[420px] lg:h-[min(64vh,600px)]" aria-label={`Open photo: ${it.h}`}>
          <img src={asset(it.img)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
          <span className="absolute bottom-4 end-4 rounded-full bg-ink-bg/70 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">Open photo ↗</span>
        </button>
        <article key={it.h} className="fade-up flex flex-col rounded-[28px] bg-blush p-6 sm:p-8 lg:p-10">
          <span className="font-display text-[clamp(60px,7vw,116px)] italic leading-[.8] text-terracotta">{it.big}</span>
          <span className="mt-3 font-mono text-[11px] uppercase tracking-[.18em] text-ink-2">{it.meta}</span>
          <h3 className="mt-6 font-display text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.06] tracking-[-.025em]">{it.h}</h3>
          <p className="mt-4 text-[15.5px] text-ink-2">{it.p}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-7">
            {it.chips.map((c) => <li key={c} className="rounded-full border border-ink/20 px-3 py-1 font-mono text-[11.5px] text-ink-2">{c}</li>)}
          </ul>
        </article>
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-5 sm:px-0" role="tablist" aria-label="Wins">
        {items.map((x, k) => (
          <button key={x.h} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`flex w-[210px] flex-none items-center gap-3 rounded-2xl border p-2.5 text-start transition sm:w-auto ${k === i ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/50"}`}>
            <img src={asset(x.img)} alt="" loading="lazy" className="h-14 w-14 flex-none rounded-xl object-cover" />
            <span className="min-w-0">
              <span className={`block font-display text-[19px] italic leading-none ${k === i ? "text-ochre" : "text-terracotta"}`}>{x.big}</span>
              <span className="mt-1 block truncate text-[12.5px] opacity-80">{x.h}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
