"use client";
import type React from "react";
import { useI18n } from "../i18n";
import { TECH } from "../data";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { Head } from "./Bits";

const STORY = [
  { label: "The gap", tone: "bg-sun", tilt: "-rotate-1" },
  { label: "The work", tone: "bg-mint", tilt: "rotate-1" },
  { label: "The why", tone: "bg-grape", tilt: "-rotate-1" },
];
const STATS = ["bg-blue", "bg-pink", "bg-lime", "bg-orange"];
const PILLARS = [{ e: "📊", tone: "bg-lime" }, { e: "🧠", tone: "bg-blue" }, { e: "🌍", tone: "bg-orange" }];

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="wrap">
        <Head tag="About me" tone="bg-mint">{t.about.title[0]}<span className="hl -rotate-1 bg-sun">{t.about.title[1].replace(/\.$/, "")}</span></Head>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {t.stats.map((s, i) => (
            <Reveal key={s.l} data-fx="pop" delay={i * 0.08} style={{ "--i": i } as React.CSSProperties} className={`pop lift floaty flex min-h-[150px] flex-col justify-between p-5 ${STATS[i]} ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              <span className="font-display text-[clamp(40px,5vw,66px)] font-black leading-none tracking-[-.04em]"><CountUp value={s.n} /></span>
              <span className="mt-3 text-[14px] font-semibold leading-snug">{s.l}</span>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {t.about.p.map((p, i) => (
            <Reveal key={i} delay={i * 0.1} className="border-t-2 border-ink pt-5">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-[44px] font-black leading-none tracking-[-.04em] text-pink">0{i + 1}</span>
                <span className="font-display text-[20px] font-black tracking-[-.01em]">{STORY[i].label}</span>
              </p>
              <p className="mt-4 text-[16px] text-ink-2">{p}</p>
            </Reveal>
          ))}
        </div>
        <ul className="mt-9 flex flex-wrap gap-2">{t.about.pills.map((p) => <li key={p} className="chip !text-[12.5px]">{p}</li>)}</ul>

        <Reveal data-fx="pop" className="pop mt-14 bg-ink p-7 text-paper sm:p-10">
          <h3 className="font-display text-[clamp(24px,3vw,40px)] font-black tracking-[-.025em]">Three things I am <span className="note text-[1.25em] text-sun">really</span> good at</h3>
          <div className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {t.focus.pillars.map((p, i) => (
              <div key={p.h} className="lift flex flex-col md:border-s-2 md:border-paper/20 md:ps-8 md:first:border-s-0 md:first:ps-0">
                <span className={`wig grid h-14 w-14 place-items-center rounded-2xl border-2 border-paper text-[27px] text-ink ${PILLARS[i].tone}`} aria-hidden="true">{PILLARS[i].e}</span>
                <h4 className="mt-5 font-display text-[21px] font-black leading-tight tracking-[-.02em]">{p.h}</h4>
                <p className="mt-2.5 text-[15px] text-paper/75">{p.p}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">{p.s.split(" · ").map((c) => <li key={c} className="rounded-full border border-paper/35 px-2.5 py-1 font-mono text-[11.5px] text-paper/85">{c}</li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="marquee mt-16 -rotate-1 border-y-2 border-ink bg-lime py-3" aria-label="Tools I use">
        <div className="marquee-track rev gap-3">
          {[...TECH, ...TECH].map((x, i) => <span key={i} className="flex-none rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-mono text-[13px] font-medium">{x}</span>)}
        </div>
      </div>
    </section>
  );
}
