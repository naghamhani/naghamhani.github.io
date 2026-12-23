"use client";
import { useI18n } from "../i18n";
import { TECH } from "../data";
import { skills } from "../lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

// Merge both lists, dropping case-only duplicates ("Pandas" / "pandas").
const ALL = [...skills.map((s) => s.replace("*", "")), ...TECH].filter((s, i, a) => a.findIndex((x) => x.toLowerCase() === s.toLowerCase()) === i);

export default function Skills() {
  const { t } = useI18n();
  const [pre, em] = t.skills.title;
  return (
    <section id="skills" className="wrap py-20 lg:py-32">
      <SectionHead index={t.skills.index} kicker={t.skills.kicker} meta="tools · methods · stack" />
      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <Reveal as="h2" className="font-display text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.03] tracking-[-.03em]">
          {pre}<em className="italic text-terracotta">{em}</em>
        </Reveal>
        <Reveal as="p" delay={0.06} className="max-w-[52ch] text-[clamp(15px,1.3vw,18px)] text-ink-2">{t.skills.intro}</Reveal>
      </div>

      {/* Three pillars */}
      <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
        {t.focus.pillars.map((p, i) => (
          <Reveal key={i} delay={i * 0.08} className="card group flex flex-col p-7 transition duration-300 hover:-translate-y-1 lg:p-8">
            <div className="flex items-center gap-3">
              <span className="font-pixel text-[11px] text-terracotta">0{i + 1}</span>
              <span className="stitch-rule flex-1 text-terracotta/40 transition-colors duration-300 group-hover:text-terracotta" aria-hidden="true" />
            </div>
            <h3 className="mb-3 mt-5 font-display text-[25px] font-medium leading-[1.15] tracking-[-.02em]">{p.h}</h3>
            <p className="mb-5 text-[15px] text-ink-2">{p.p}</p>
            <p className="mt-auto font-mono text-[11.5px] leading-relaxed text-ink-3">{p.s}</p>
          </Reveal>
        ))}
      </div>

      {/* The working toolkit */}
      <Reveal className="mt-10 grid gap-x-10 gap-y-4 border-t border-ink/15 pt-7 lg:mt-12 lg:grid-cols-[200px_1fr]">
        <p className="pixel-head text-[11px] text-ink-2">Toolkit · {ALL.length}</p>
        <ul className="flex flex-wrap gap-2">
          {ALL.map((s) => (
            <li key={s} className="rounded-md border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[12.5px] text-ink-2 transition hover:border-terracotta hover:text-terracotta">{s}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
