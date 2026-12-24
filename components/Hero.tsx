"use client";
import type React from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="relative overflow-hidden bg-sun-soft pb-16 pt-28 lg:pb-24 lg:pt-36">
      {/* loose shapes */}
      <span data-parallax="0.35" className="absolute -left-10 top-40 hidden h-28 w-28 animate-bob rounded-full border-2 border-ink bg-pink lg:block" aria-hidden="true" />
      <span data-parallax="-0.25" data-px="0.12" className="absolute bottom-10 left-[44%] hidden h-14 w-14 animate-bob rounded-2xl border-2 border-ink bg-blue [--r:14deg] [animation-delay:-2s] lg:block" aria-hidden="true" />
      <span data-parallax="0.5" className="absolute right-6 top-28 hidden animate-spinslow font-display text-[54px] font-black leading-none lg:block" aria-hidden="true">✦</span>

      <div className="wrap relative grid items-center gap-x-10 gap-y-14 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="tag enter -rotate-2 bg-paper"><span className="inline-block origin-[70%_70%] animate-wave">👋</span> hey, I am</p>
          <h1 style={{ "--i": 1 } as React.CSSProperties} className="enter mt-5 font-display text-[clamp(52px,9.6vw,138px)] font-black leading-[.86] tracking-[-.045em]">
            Nagham <span className="hl mt-2 -rotate-2 bg-pink pb-[.06em]">Alhoubani</span>
          </h1>
          <div className="[container-type:inline-size]">
            <p style={{ "--i": 2 } as React.CSSProperties} className="enter mt-8 whitespace-nowrap font-display text-[min(42px,5.9cqw)] font-extrabold leading-[1.15] tracking-[-.025em]">
              {t.hero.title[0]}<span className="note text-[1.25em]">{t.hero.title[1]}</span>{t.hero.title[2]}
            </p>
          </div>
          <p style={{ "--i": 3 } as React.CSSProperties} className="enter mt-5 max-w-[54ch] text-[17px] font-medium text-ink/85">{t.hero.lead}</p>
          <div style={{ "--i": 4 } as React.CSSProperties} className="enter mt-8 flex flex-wrap gap-3.5">
            <a href="#work" className="btn bg-ink text-paper">See the wins <span aria-hidden="true">→</span></a>
            <a href="#contact" data-confetti className="btn bg-paper">Say hi</a>
            <a href={asset("/Nagham_Alhoubani_Resume_2026.pdf")} download className="btn bg-lime">Résumé ↓</a>
          </div>
        </div>

        <div style={{ "--i": 3 } as React.CSSProperties} className="enter relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <figure data-parallax="0.07" className="pop floaty relative rotate-3 bg-white p-3.5 pb-5 transition duration-300 hover:rotate-0">
            <span className="tape" aria-hidden="true" />
            <img src={asset("img/graduated.jpg")} alt="Nagham in her graduation cap and gown" className="aspect-[4/5] w-full rounded-[14px] border-2 border-ink object-cover object-top" />
            <figcaption className="note mt-3 text-center text-[27px]">class of 2025 🎓</figcaption>
          </figure>
          {/* turning sticker */}
          <div style={{ "--i": 5 } as React.CSSProperties} className="enter-pop absolute -left-2 -top-9 grid h-[132px] w-[132px] place-items-center rounded-full border-2 border-ink bg-pink shadow-[5px_5px_0_rgb(var(--ink))] sm:-left-12">
            <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spinslow" aria-hidden="true">
              <defs><path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text className="fill-ink font-display text-[12.5px] font-extrabold uppercase" letterSpacing="2.2"><textPath href="#ring">3× national winner ✦ 9XAI fellow ✦</textPath></text>
            </svg>
            <span className="font-display text-[34px] font-black" role="img" aria-label="trophy">🏆</span>
          </div>
          <p className="note mt-7 rotate-[-3deg] text-end text-[26px]">↑ data scientist & AI engineer from Amman 🇯🇴</p>
        </div>
      </div>
    </section>
  );
}
