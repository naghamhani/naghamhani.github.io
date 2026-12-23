"use client";
import { useI18n } from "../i18n";
import { projects } from "../data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Stitch from "./Stitch";
import { star, medallion } from "../lib/stitches";

const isAward = (c: string) => /place|🏆|🥈|🥉/i.test(c);
const clean = (c: string) => c.replace(/\s*[🏆🥈🥉]/gu, "").trim();
const wins = projects.filter((p) => isAward(p.cat.en));
const rest = projects.filter((p) => !isAward(p.cat.en));

export default function Work() {
  const { t, lang } = useI18n();
  const [pre, em] = t.work.title;
  return (
    <section id="work" className="border-y border-ink/10 bg-paper-2/60">
      <div className="wrap py-20 lg:py-32">
        <SectionHead index={t.work.index} kicker={t.work.kicker} meta={`${projects.length} projects`} />
        <Reveal as="h2" className="mb-12 max-w-[18ch] font-display text-[clamp(32px,4.8vw,66px)] font-medium leading-[1.02] tracking-[-.03em] lg:mb-16">
          {pre}<em className="italic text-terracotta">{em}</em>
        </Reveal>

        {/* Podium finishes */}
        <div className="grid gap-5 md:grid-cols-2">
          {wins.map((p, i) => (
            <Reveal key={p.h.en} delay={(i % 2) * 0.08} as="article" className={`group relative flex flex-col overflow-hidden rounded-2xl p-7 transition duration-300 hover:-translate-y-1 lg:p-9 ${i === 0 ? "on-dark cloth-dark text-paper md:col-span-2" : "card"}`}>
              {i === 0 && (
                <div className="pointer-events-none absolute -end-10 top-1/2 hidden -translate-y-1/2 opacity-90 md:block lg:end-10">
                  <Stitch fn={medallion} cols={45} rows={45} cell={5.4} duration={2200} tone="dark" />
                </div>
              )}
              <div className="relative flex items-center gap-3">
                <Stitch fn={star} cols={9} rows={9} cell={3.4} duration={600} tone={i === 0 ? "dark" : "auto"} className="flex-none" />
                <span className={`pixel-head text-[11px] ${i === 0 ? "text-ochre" : "text-terracotta"}`}>{clean(p.cat[lang])}</span>
                <span className={`font-mono text-[12px] ${i === 0 ? "text-paper/50" : "ms-auto text-ink-3"}`}>{i === 0 ? "· " : ""}{p.year}</span>
              </div>
              <h3 className={`relative mt-6 font-display font-medium leading-[1.06] tracking-[-.025em] ${i === 0 ? "max-w-[20ch] text-[clamp(28px,3.8vw,52px)]" : "text-[clamp(23px,2.3vw,30px)]"}`}>{p.h[lang]}</h3>
              <p className={`relative mt-4 text-[15.5px] ${i === 0 ? "max-w-[52ch]" : "max-w-[62ch]"} ${i === 0 ? "text-paper/75" : "text-ink-2"}`}>{p.p[lang]}</p>
              <ul className="relative mt-auto flex flex-wrap gap-2 pt-7">
                {p.s.split(" · ").map((chip) => (
                  <li key={chip} className={`rounded-md border px-2.5 py-1 font-mono text-[11.5px] ${i === 0 ? "border-paper/20 text-paper/70" : "border-ink/15 text-ink-2"}`}>{chip}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Everything else */}
        <div className="mt-14 flex items-center gap-3.5 lg:mt-20">
          <span className="pixel-head text-[11px] text-ink-2">More projects</span>
          <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[.18em] text-ink-3">{rest.length}</span>
        </div>
        <ul className="mt-2 grid gap-x-14 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.h.en} as="li" delay={(i % 2) * 0.05} className="group border-b border-ink/12 py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[21px] font-medium leading-snug tracking-[-.015em] transition-colors group-hover:text-terracotta">{p.h[lang]}</h3>
                <span className="flex-none font-mono text-[11px] uppercase tracking-[.1em] text-terracotta">{p.cat[lang]}</span>
              </div>
              <p className="mt-2 text-[14.5px] text-ink-2">{p.p[lang]}</p>
              <p className="mt-3 font-mono text-[11.5px] text-ink-3">{p.s} · {p.year}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
