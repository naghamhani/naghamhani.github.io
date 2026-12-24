"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { projects } from "../data";
import Reveal from "./Reveal";

const isAward = (c: string) => /place|🏆|🥈|🥉/i.test(c);
// The fellowship is a role, shown in The path, so it is not listed as a project.
const rest = projects.filter((p) => !isAward(p.cat.en) && p.cat.en !== "Fellowship");

// Chapter 5. An index you run a finger down: the title list on one side,
// the chosen project opening on the other.
export default function Projects() {
  const { lang } = useI18n();
  const [i, setI] = useState(0);
  const p = rest[i];
  const detail = (
    <>
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 flex-none rounded-full bg-terracotta" aria-hidden="true" />
        <span className="pixel-head text-[11px] text-ochre">{p.cat[lang]}</span>
        <span className="ms-auto font-mono text-[12px] text-paper/50">{p.year}</span>
      </div>
      <h3 className="mt-6 font-display text-[clamp(26px,3vw,44px)] font-medium leading-[1.05] tracking-[-.03em]">{p.h[lang]}</h3>
      <p className="mt-4 text-[15.5px] text-paper/75">{p.p[lang]}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {p.s.split(" · ").map((c) => <li key={c} className="rounded-md border border-paper/20 px-2.5 py-1 font-mono text-[11.5px] text-paper/70">{c}</li>)}
      </ul>
    </>
  );
  return (
    <section id="projects" className="wrap py-20 lg:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-14">
        <Reveal as="h2" className="max-w-[15ch] font-display text-[clamp(34px,5.2vw,78px)] font-medium leading-[.98] tracking-[-.035em]">Beyond the podium, <em className="italic text-terracotta">the builds.</em></Reveal>
        <Reveal as="p" delay={0.06} className="pixel-head text-[11px] text-ink-3">05 · {rest.length} projects</Reveal>
      </div>
      <div className="grid gap-x-14 lg:grid-cols-[1.05fr_.95fr]">
        <ol>
          {rest.map((r, k) => (
            <li key={r.h.en} className="border-b border-ink/[.12] first:border-t">
              <button
                onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)}
                aria-expanded={i === k}
                className={`group flex w-full items-baseline gap-4 py-5 text-start transition-all duration-300 lg:py-6 ${i === k ? "ps-3 text-terracotta lg:ps-5" : "text-ink hover:text-terracotta"}`}
              >
                <span className="w-7 flex-none font-mono text-[12px] tabular-nums text-ink-3">{String(k + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(20px,2.3vw,32px)] font-medium leading-[1.12] tracking-[-.02em]">{r.h[lang]}</span>
                <span className={`ms-auto flex-none text-xl transition-transform duration-300 ${i === k ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} aria-hidden="true">→</span>
              </button>
              {i === k && <div className="on-dark cloth-dark ring-1 ring-white/10 fade-up mb-5 rounded-[22px] p-6 text-paper lg:hidden">{detail}</div>}
            </li>
          ))}
        </ol>
        <div className="hidden lg:block">
          <div key={i} className="on-dark cloth-dark ring-1 ring-white/10 fade-up sticky top-28 overflow-hidden rounded-[28px] p-10 text-paper xl:p-12">
            <span className="pointer-events-none absolute -end-3 -top-10 font-display text-[230px] font-medium italic leading-none tracking-[-.06em] text-paper/[.06]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="relative">{detail}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
