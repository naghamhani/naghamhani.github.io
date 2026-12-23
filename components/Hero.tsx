"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import Stitch from "./Stitch";
import { medallion } from "../lib/stitches";
import gallery from "../data/gallery.json";

const strip = gallery.filter((g) => ["award", "experience"].includes(g.cat)).slice(0, 14);
const stripItems = strip.map((g) => ({ src: g.src, cap: { en: g.en, ar: g.ar }, video: g.video, date: g.date }));

function fmtDate(d: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  const month = new Date(+y, +m - 1).toLocaleString("en", { month: "short" });
  return `${month} ${y}`;
}

export default function Hero() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [pre, em, post] = t.hero.title;
  const [count, setCount] = useState(0);
  return (
    <section id="hero" className="relative overflow-hidden pt-28 lg:pt-36">
      <div className="wrap grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <Reveal as="p" className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12.5px] uppercase tracking-[.14em] text-ink-2">
            <span className="h-2 w-2 animate-pulse2 rounded-full bg-terracotta" /> {t.hero.eyebrow}
          </Reveal>
          <h1 className="font-display text-[clamp(40px,5.3vw,76px)] font-medium leading-[1] tracking-[-.035em]">
            <Typewriter
              className="block"
              replayEvent="hero:replay"
              parts={[
                { text: pre },
                { text: em, className: "italic text-terracotta" },
                { text: post },
              ]}
            />
          </h1>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[64ch] text-[clamp(15px,1.15vw,16.5px)] text-ink-2">{t.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta-dk">{t.hero.seeWork} <span aria-hidden="true">↓</span></a>
            <a href="#contact" className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-paper">{t.hero.getInTouch}</a>
          </Reveal>
        </div>

        {/* The pattern: stitched in from the centre out */}
        <figure className="mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[520px]">
          <Stitch fn={medallion} cols={45} rows={45} duration={3200} delay={1500} onCount={setCount} />
          <figcaption className="mt-4 flex items-center gap-3 font-pixel text-[10px] uppercase text-ink-3">
            <span>Fig. 01</span>
            <span className="stitch-rule flex-1 text-ink/20" aria-hidden="true" />
            <span>{count ? `${count.toLocaleString("en")} stitches · 3 threads` : "3 threads"}</span>
          </figcaption>
        </figure>
      </div>

      <Reveal delay={0.2} as="ul" className="wrap mt-12 flex flex-wrap gap-2.5 lg:mt-6">
        {t.hero.proof.map((p, i) => (
          <li key={i} className={`rounded-full border px-3.5 py-2 font-mono text-[11.5px] ${i === 0 ? "border-terracotta bg-terracotta font-medium text-white" : "border-ink/15 bg-paper text-ink-2"}`}>{p}</li>
        ))}
      </Reveal>

      <Reveal delay={0.25} className="mt-8 pb-14 lg:pb-20">
        <div className="marquee">
          <div className="marquee-track gap-[18px]">
            {[...strip, ...strip].map((g, i) => (
              <figure key={i} className="group relative aspect-[4/3] w-[clamp(190px,20vw,250px)] flex-none cursor-pointer overflow-hidden rounded-xl" onClick={() => open(stripItems, i % strip.length)}>
                <img src={asset(g.src)} alt={g[lang]} loading={i < 6 ? "eager" : "lazy"} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-bg/85 to-transparent px-3.5 pb-2.5 pt-6 font-mono text-[11px] text-white">
                  {g[lang]}{g.date ? <span className="ml-1.5 opacity-70">· {fmtDate(g.date)}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
