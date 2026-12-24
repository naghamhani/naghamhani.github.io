"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { useScrollProgress } from "../useScrollProgress";
import Stitch from "./Stitch";
import { medallion } from "../lib/stitches";

// Chapter 1. A pinned, scroll-driven scene: the name first, then, as the
// pattern grows and turns behind it, the thesis.
export default function Opening() {
  const { t } = useI18n();
  const [late, setLate] = useState(false);
  const ref = useScrollProgress<HTMLElement>((p) => setLate(p > 0.3));
  const [pre, em, post] = t.hero.title;
  return (
    <section id="top" ref={ref} className="on-dark cloth-dark relative h-[230vh] text-paper" style={{ ["--p" as string]: 0 }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* the pattern */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 w-[min(88vh,118vw)] will-change-transform"
          style={{ transform: "translate(-50%,-50%) scale(calc(.82 + var(--p) * 1.5)) rotate(calc(var(--p) * 45deg))", opacity: "calc(.62 - var(--p) * .44)" }}
        >
          <Stitch fn={medallion} cols={45} rows={45} duration={3400} delay={1500} tone="dark" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(var(--ink-bg))_88%)]" aria-hidden="true" />

        {/* scene one: the name */}
        <div
          className="wrap absolute inset-0 flex flex-col justify-center will-change-transform"
          style={{ opacity: "calc(1 - var(--p) * 3.4)", transform: "translateY(calc(var(--p) * -110px))" }}
          aria-hidden={late}
        >
          <p className="mb-5 flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[.16em] text-paper/70 sm:text-[12.5px]">
            <span className="h-2 w-2 flex-none animate-pulse2 rounded-full bg-terracotta" /> {t.hero.eyebrow}
          </p>
          <h1 className="font-display font-medium leading-[.86] tracking-[-.045em]">
            <span className="block text-[clamp(64px,17.5vw,270px)]">Nagham</span>{" "}
            <span className="block ps-[6vw] text-[clamp(60px,16.4vw,254px)] italic text-ochre">Alhoubani</span>
          </h1>
          <div className="mt-10 flex items-end justify-between gap-6 font-mono text-[11.5px] uppercase tracking-[.16em] text-paper/60">
            <span className="max-w-[26ch]">Tech for the places<br />tech forgets</span>
            <span className="flex items-center gap-2.5">Scroll <span aria-hidden="true" className="inline-block h-9 w-px animate-pulse bg-paper/60" /></span>
          </div>
        </div>

        {/* scene two: the thesis */}
        <div
          className={`wrap absolute inset-0 flex flex-col justify-center will-change-transform ${late ? "" : "invisible"}`}
          style={{ opacity: "calc((var(--p) - .34) * 3.2)", transform: "translateY(calc((1 - var(--p)) * 70px))" }}
        >
          <h2 className="max-w-[17ch] font-display text-[clamp(31px,5.6vw,86px)] font-medium leading-[1] tracking-[-.035em]">
            {pre}<em className="italic text-ochre">{em}</em>{post}
          </h2>
          <p className="mt-6 max-w-[66ch] text-[clamp(13.5px,1.15vw,16.5px)] text-paper/75">{t.hero.lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta-dk">{t.hero.seeWork} <span aria-hidden="true">→</span></a>
            <a href="#contact" className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-paper/50 px-6 py-3 font-semibold transition hover:bg-paper hover:text-ink-bg">{t.hero.getInTouch}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
