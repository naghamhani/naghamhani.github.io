"use client";
import { useI18n } from "../i18n";
import CountUp from "./CountUp";
import Stitch from "./Stitch";
import Band from "./Band";
import { tally, threeStars, type StitchFn } from "../lib/stitches";

// Each number drawn as a unit chart: one stitch per unit.
const CHARTS: { fn: StitchFn; cols: number; rows: number; note: string }[] = [
  { fn: tally(36.6), cols: 20, rows: 2, note: "of 4.0 · 1 stitch = 0.1" },
  { fn: threeStars, cols: 23, rows: 7, note: "1 star = 1 national win" },
  { fn: tally(87), cols: 29, rows: 3, note: "1 stitch = 1 certificate" },
  { fn: tally(18), cols: 9, rows: 2, note: "1 stitch = 1 article" },
];

export default function Stats() {
  const { t } = useI18n();
  return (
    <section className="on-dark cloth-dark text-paper" aria-label="By the numbers">
      <div className="wrap grid grid-cols-2 gap-x-7 gap-y-10 pb-16 md:grid-cols-4 lg:pb-24">
        {t.stats.map((s, i) => (
          <div key={i} className="flex flex-col gap-3 border-t border-paper/15 pt-5">
            <span className="font-display text-[clamp(40px,5vw,64px)] font-medium leading-none tracking-[-.03em] text-ochre"><CountUp value={s.n} /></span>
            <span className="max-w-[24ch] text-[13.5px] text-paper/70">{s.l}</span>
            <div className="mt-auto pt-2">
              <Stitch fn={CHARTS[i].fn} cols={CHARTS[i].cols} rows={CHARTS[i].rows} cell={i === 1 ? 5 : 7} order="rows" duration={1400} tone="dark" className="max-w-full overflow-hidden" />
              <span className="mt-2 block font-pixel text-[9px] uppercase text-paper/40">{CHARTS[i].note}</span>
            </div>
          </div>
        ))}
      </div>
      <Band variant="zigzag" tone="dark" bleed />
    </section>
  );
}
