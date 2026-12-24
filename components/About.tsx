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

        <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
          <div className="space-y-6">
            {t.about.p.map((p, i) => (
              <Reveal key={i} data-fx="left" delay={i * 0.05} className={`pop relative bg-white p-6 sm:p-7 ${STORY[i].tilt}`}>
                <span className={`tag absolute -top-4 start-5 ${STORY[i].tone}`}>{i + 1}. {STORY[i].label}</span>
                <p className="pt-3 text-[16.5px]">{p}</p>
              </Reveal>
            ))}
          </div>
          <div>
            <div className="grid grid-cols-2 gap-5">
              {t.stats.map((s, i) => (
                <Reveal key={s.l} data-fx="pop" delay={i * 0.08} style={{ "--i": i } as React.CSSProperties} className={`pop lift floaty flex aspect-square flex-col justify-between p-4 sm:p-5 ${STATS[i]} ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                  <span className="font-display text-[clamp(38px,5vw,64px)] font-black leading-none tracking-[-.04em]"><CountUp value={s.n} /></span>
                  <span className="text-[14px] font-semibold leading-snug">{s.l}</span>
                </Reveal>
              ))}
            </div>
            <ul className="mt-9 flex flex-wrap gap-2">{t.about.pills.map((p) => <li key={p} className="chip !text-[12.5px]">{p}</li>)}</ul>
          </div>
        </div>

        <h3 className="mt-20 font-display text-[clamp(26px,3.2vw,42px)] font-black tracking-[-.025em]">Three things I am <span className="note text-[1.25em]">really</span> good at</h3>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {t.focus.pillars.map((p, i) => (
            <Reveal key={p.h} delay={i * 0.06} className="pop lift flex flex-col bg-white p-6">
              <span className={`grid h-16 w-16 place-items-center rounded-2xl border-[2.5px] border-ink text-[30px] wig ${PILLARS[i].tone}`} aria-hidden="true">{PILLARS[i].e}</span>
              <h4 className="mt-5 font-display text-[22px] font-black leading-tight tracking-[-.02em]">{p.h}</h4>
              <p className="mt-2.5 text-[15.5px] text-ink-2">{p.p}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">{p.s.split(" · ").map((c) => <li key={c} className="chip">{c}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="marquee mt-16 -rotate-1 border-y-[2.5px] border-ink bg-lime py-3" aria-label="Tools I use">
        <div className="marquee-track rev gap-3">
          {[...TECH, ...TECH].map((x, i) => <span key={i} className="flex-none rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-mono text-[13px] font-medium">{x}</span>)}
        </div>
      </div>
    </section>
  );
}
