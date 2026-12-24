"use client";
import { useI18n } from "../i18n";
import { projects, featured } from "../data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import Reveal from "./Reveal";
import { Head, Shapes } from "./Bits";

const isAward = (c: string) => /place/i.test(c);
const PHOTOS = ["img/me-with-first-place-winning-check.jpg", "img/hakeem-solo-win-photo-with-ceo-of-ehs-and-marw.jpg", "img/second-place-tahalouf-al-emarate.jpg", "img/dsc07036.jpg"];
const LOOK = [
  { tilt: "-rotate-2", badge: "bg-sun", medal: "🥇" },
  { tilt: "rotate-1", badge: "bg-orange", medal: "🥉" },
  { tilt: "-rotate-1", badge: "bg-lime", medal: "🥈" },
  { tilt: "rotate-2", badge: "bg-blue", medal: "🥈" },
];
const wins = projects.filter((p) => isAward(p.cat.en)).map((p, i) => ({ ...p, img: PHOTOS[i], place: (p.cat.en.match(/\d(st|nd|rd|th)/i) || [""])[0], ...LOOK[i] }));

export default function Wins() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const shots = wins.map((w) => ({ src: w.img, cap: w.h }));
  return (
    <section id="work" className="relative overflow-clip bg-pink-soft py-20 lg:py-28">
      <Shapes a="bg-sun" b="bg-blue" />
      <div className="wrap relative">
        <Head layout="split" tag="The wins" tone="bg-sun" note="four podiums so far, and I am still counting">{t.work.title[0]}{t.work.title[1]}</Head>
        <div className="grid gap-7 lg:grid-cols-[1.08fr_.92fr]">
          {wins.slice(0, 1).map((p) => (
            <Reveal as="article" key={p.h.en} data-fx="left" className="pop lift relative flex flex-col bg-white p-3.5 lg:-rotate-1">
              <span className={`floaty absolute -right-3 -top-6 z-10 grid h-[92px] w-[92px] rotate-12 place-items-center rounded-full border-2 border-ink font-display text-[28px] font-black shadow-[4px_4px_0_rgb(var(--ink))] ${p.badge}`}>{p.place}</span>
              <button type="button" onClick={() => open(shots, 0)} className="relative block aspect-[16/11] w-full overflow-hidden rounded-[14px] border-2 border-ink lg:aspect-auto lg:min-h-[300px] lg:flex-1" aria-label={`Open photo: ${p.h[lang]}`}>
                <img src={asset(p.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition duration-500 hover:scale-105" />
              </button>
              <div className="px-2 pb-2 pt-5">
                <p className="font-mono text-[12px] font-medium uppercase tracking-[.12em] text-ink-2">{p.medal} {p.place} place · {p.year}</p>
                <h3 className="mt-2 font-display text-[clamp(24px,2.8vw,36px)] font-black leading-[1.05] tracking-[-.02em]">{p.h[lang]}</h3>
                <p className="mt-2.5 max-w-[52ch] text-[16px] text-ink-2">{p.p[lang]}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">{p.s.split(" · ").map((c) => <li key={c} className="chip">{c}</li>)}</ul>
              </div>
            </Reveal>
          ))}
          <div className="grid gap-6">
            {wins.slice(1).map((p, k) => (
              <Reveal as="article" key={p.h.en} data-fx="right" delay={k * 0.09} className="pop-sm lift relative grid grid-cols-[104px_1fr] items-center gap-4 bg-white p-3 sm:grid-cols-[150px_1fr] sm:gap-5">
                <button type="button" onClick={() => open(shots, k + 1)} className="relative block h-full min-h-[112px] overflow-hidden rounded-[12px] border-2 border-ink" aria-label={`Open photo: ${p.h[lang]}`}>
                  <img src={asset(p.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 hover:scale-105" />
                </button>
                <div className="py-1 pe-2">
                  <p className="flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[.1em] text-ink-2">
                    <span className={`rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-[12px] font-black tracking-normal text-ink ${p.badge}`}>{p.medal} {p.place}</span>{p.year}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(18px,1.7vw,22px)] font-black leading-[1.12] tracking-[-.015em]">{p.h[lang]}</h3>
                  <p className="mt-1.5 text-[14px] leading-snug text-ink-2">{p.p[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal as="article" data-fx="pop" className="pop mt-10 grid overflow-hidden bg-ink text-paper md:grid-cols-[.9fr_1.1fr]">
          <img src={asset(featured.img)} alt="Nagham presenting her capstone" loading="lazy" className="h-64 w-full object-cover md:h-full" />
          <div className="p-7 sm:p-10">
            <span className="tag rotate-1 bg-lime text-ink !shadow-[3px_3px_0_rgb(var(--paper))]">{t.work.featuredBadge}</span>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[.14em] text-paper/60">{t.work.featuredKicker}</p>
            <h3 className="mt-2 font-display text-[clamp(26px,3.4vw,44px)] font-black leading-[1.04] tracking-[-.025em]">{t.work.featuredTitle}</h3>
            <p className="mt-4 text-[16px] text-paper/80">{t.work.featuredBody}</p>
            <p className="note floaty mt-5 text-[26px] text-sun">the project I am proudest of ♥</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
