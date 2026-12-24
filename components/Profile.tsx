"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { TECH } from "../data";
import { skills } from "../lib/data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import Stitch from "./Stitch";
import { tally, threeStars, type StitchFn } from "../lib/stitches";

const TOOLS = [...skills.map((s) => s.replace("*", "")), ...TECH].filter((s, i, a) => a.findIndex((x) => x.toLowerCase() === s.toLowerCase()) === i);
const STEPS = ["The gap", "The work", "The why"];
const CHARTS: { fn: StitchFn; cols: number; rows: number; cell: number }[] = [
  { fn: tally(36.6), cols: 20, rows: 2, cell: 7 },
  { fn: threeStars, cols: 23, rows: 7, cell: 5 },
  { fn: tally(87), cols: 29, rows: 3, cell: 6 },
  { fn: tally(18), cols: 9, rows: 2, cell: 7 },
];
const TILE = "rounded-[26px] border border-ink/10";

// Chapter 3. Who is behind the work, laid out as one board instead of a
// stack of sections: story, portrait, numbers, strengths, tools.
export default function Profile() {
  const { t } = useI18n();
  const { open } = useLightbox();
  const [step, setStep] = useState(0);
  const [pre, em] = t.about.title;
  return (
    <section id="about" className="wrap py-20 lg:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-14">
        <Reveal as="h2" className="max-w-[16ch] font-display text-[clamp(34px,5.2vw,78px)] font-medium leading-[.98] tracking-[-.035em]">{pre}<em className="italic text-terracotta">{em}</em></Reveal>
        <Reveal as="p" delay={0.06} className="pixel-head text-[11px] text-ink-3">03 · {t.about.kicker}</Reveal>
      </div>

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {/* story */}
        <Reveal className={`${TILE} flex flex-col bg-paper/80 p-6 sm:p-9 lg:col-span-7 lg:row-span-2 lg:p-11`}>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="About, in three parts">
            {STEPS.map((s, i) => (
              <button key={s} role="tab" aria-selected={step === i} onClick={() => setStep(i)} className={`rounded-full border px-4 py-2 font-mono text-[12px] transition ${step === i ? "border-terracotta bg-terracotta text-white" : "border-ink/15 text-ink-2 hover:border-ink"}`}>
                <span className="opacity-60">0{i + 1}</span> {s}
              </button>
            ))}
          </div>
          <p key={step} className="fade-up mt-7 text-[clamp(16px,1.45vw,20px)] leading-[1.6] text-ink">{t.about.p[step]}</p>
          <div className="mt-auto flex items-center justify-between gap-4 pt-8">
            <ul className="flex flex-wrap gap-2">
              {t.about.pills.map((p) => <li key={p} className="rounded-md border border-ink/15 px-2.5 py-1 font-mono text-[11.5px] text-ink-2">{p}</li>)}
            </ul>
            <button onClick={() => setStep((s) => (s + 1) % STEPS.length)} aria-label="Next part" className="grid h-11 w-11 flex-none place-items-center rounded-full border-[1.5px] border-ink text-lg transition hover:bg-ink hover:text-paper">→</button>
          </div>
        </Reveal>

        {/* portrait */}
        <Reveal delay={0.06} className={`${TILE} group relative min-h-[420px] overflow-hidden lg:col-span-5 lg:row-span-2`}>
          <button type="button" onClick={() => open([{ src: "img/graduated.jpg", cap: "Graduation — HTU, Data Science & AI" }], 0)} className="absolute inset-0 block" aria-label="Open portrait">
            <img src={asset("img/graduated.jpg")} alt="Nagham Alhoubani at graduation" loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-bg/80 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-start text-white">
              <span className="font-display text-[26px] font-medium leading-[1.05] tracking-[-.02em]">BSc Data Science<br /><em className="italic text-ochre">&amp; Artificial Intelligence</em></span>
              <span className="font-mono text-[11px] uppercase tracking-[.16em] text-white/75">HTU · 2025</span>
            </span>
          </button>
        </Reveal>

        {/* numbers */}
        {t.stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.05} className={`${TILE} flex flex-col gap-2 p-6 lg:col-span-3 ${i === 1 ? "border-transparent bg-terracotta text-white" : i === 2 ? "on-dark cloth-dark border-transparent text-paper" : "bg-paper/80"}`}>
            <span className={`font-display text-[clamp(46px,5vw,72px)] font-medium leading-none tracking-[-.04em] ${i === 2 ? "text-ochre" : ""}`}><CountUp value={s.n} /></span>
            <span className={`text-[13.5px] ${i === 1 ? "text-white/85" : i === 2 ? "text-paper/70" : "text-ink-2"}`}>{s.l}</span>
            <div className={`mt-auto pt-4 ${i === 1 ? "opacity-0" : ""}`}>
              <Stitch fn={CHARTS[i].fn} cols={CHARTS[i].cols} rows={CHARTS[i].rows} cell={CHARTS[i].cell} order="rows" duration={1400} tone={i === 2 ? "dark" : "auto"} className="max-w-full overflow-hidden" />
            </div>
          </Reveal>
        ))}

        {/* strengths */}
        {t.focus.pillars.map((p, i) => (
          <Reveal key={i} delay={i * 0.06} className={`${TILE} group flex flex-col bg-paper/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-terracotta/50 sm:p-8 lg:col-span-4`}>
            <span className="font-display text-[44px] font-medium italic leading-none text-terracotta/30 transition-colors duration-300 group-hover:text-terracotta">0{i + 1}</span>
            <h3 className="mb-3 mt-4 font-display text-[24px] font-medium leading-[1.12] tracking-[-.02em]">{p.h}</h3>
            <p className="mb-5 text-[14.5px] text-ink-2">{p.p}</p>
            <p className="mt-auto font-mono text-[11.5px] leading-relaxed text-ink-3">{p.s}</p>
          </Reveal>
        ))}

        {/* tools */}
        <Reveal className={`${TILE} overflow-hidden bg-paper/80 py-5 lg:col-span-12`}>
          <div className="marquee">
            <ul className="marquee-track fast items-center gap-3 px-3">
              {[...TOOLS, ...TOOLS].map((s, i) => (
                <li key={i} className="flex-none rounded-full border border-ink/15 px-4 py-2 font-mono text-[13px] text-ink-2">{s}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
