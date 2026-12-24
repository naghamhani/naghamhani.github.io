"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { projects, featured } from "../data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";

const isAward = (c: string) => /place|🏆|🥈|🥉/i.test(c);
const ordinal = (c: string) => (c.match(/\d(st|nd|rd|th)/i) || [""])[0];
// One photo per podium finish, in the order they appear in the data.
const PHOTOS = ["img/me-with-first-place-winning-check.jpg", "img/hakeem-solo-win-photo-with-ceo-of-ehs-and-marw.jpg", "img/second-place-tahalouf-al-emarate.jpg", "img/dsc07036.jpg"];
const wins = projects.filter((p) => isAward(p.cat.en)).map((p, i) => ({ ...p, img: PHOTOS[i] }));

// Chapter 2. On large screens the page pins and the story moves sideways as
// you scroll; on small screens it is a swipeable row.
export default function Wins() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(1);
  const total = wins.length + 2;
  const [pre, em] = t.work.title;

  useEffect(() => {
    const sec = section.current, tr = track.current;
    if (!sec || !tr) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let dist = 0, raf = 0;
    const measure = () => {
      if (mq.matches) {
        dist = Math.max(tr.scrollWidth - window.innerWidth, 0);
        sec.style.height = `${window.innerHeight + dist}px`;
      } else {
        dist = 0;
        sec.style.height = "";
        tr.style.transform = "";
      }
      update();
    };
    const update = () => {
      raf = 0;
      let p = 0;
      if (mq.matches && dist > 0) {
        p = Math.min(Math.max(-sec.getBoundingClientRect().top / dist, 0), 1);
        tr.style.transform = `translate3d(${-p * dist}px,0,0)`;
      } else {
        const max = tr.scrollWidth - tr.clientWidth;
        p = max > 0 ? tr.scrollLeft / max : 0;
      }
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setN(Math.min(total, Math.round(p * (total - 1)) + 1));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", measure);
    tr.addEventListener("scroll", on, { passive: true });
    mq.addEventListener("change", measure);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("scroll", on); window.removeEventListener("resize", measure); tr.removeEventListener("scroll", on); mq.removeEventListener("change", measure); };
  }, [total]);

  const panel = "flex-none snap-center w-[86vw] sm:w-[70vw] lg:w-[min(64vw,980px)]";
  return (
    <section id="work" ref={section} className="relative bg-paper-2/60">
      <div className="top-0 flex flex-col justify-center overflow-hidden py-16 lg:sticky lg:h-screen lg:py-0 lg:pt-16">
        <div ref={track} className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-5 will-change-transform sm:px-8 lg:snap-none lg:gap-8 lg:overflow-visible lg:px-20">
          {/* intro */}
          <div className="flex w-[78vw] flex-none snap-center flex-col justify-center sm:w-[52vw] lg:w-[34vw]">
            <p className="pixel-head mb-5 text-[11px] text-terracotta">02 · {t.work.kicker}</p>
            <h2 className="font-display text-[clamp(34px,4.6vw,70px)] font-medium leading-[1] tracking-[-.035em]">{pre}<em className="italic text-terracotta">{em}</em></h2>
            <p className="mt-6 max-w-[34ch] text-[15.5px] text-ink-2">Four podium finishes since 2024, then the research underneath them.</p>
            <p className="mt-8 flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[.16em] text-ink-3"><span className="lg:hidden">Swipe</span><span className="hidden lg:inline">Keep scrolling</span> <span aria-hidden="true" className="text-terracotta">→</span></p>
          </div>

          {wins.map((p, i) => (
            <article key={p.h.en} className={`${panel} grid overflow-hidden rounded-[28px] md:grid-cols-[.9fr_1.1fr] ${i === 0 ? "on-dark cloth-dark ring-1 ring-white/10 text-paper" : "card bg-paper"}`}>
              <button type="button" onClick={() => open([{ src: p.img, cap: p.h }], 0)} className="group relative block h-[230px] overflow-hidden md:h-auto md:min-h-[440px] lg:min-h-[min(62vh,560px)]" aria-label={`Open photo: ${p.h[lang]}`}>
                <img src={asset(p.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink-bg/55 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 start-5 font-mono text-[11px] uppercase tracking-[.16em] text-white/85">{p.year}</span>
              </button>
              <div className="relative flex flex-col p-6 sm:p-8 lg:p-10">
                <span className={`font-display text-[clamp(64px,8vw,128px)] font-medium italic leading-[.8] tracking-[-.05em] ${i === 0 ? "text-ochre" : "text-terracotta"}`}>{ordinal(p.cat.en)}</span>
                <span className={`mt-3 font-mono text-[11px] uppercase tracking-[.18em] ${i === 0 ? "text-paper/55" : "text-ink-3"}`}>place · {p.win ? "national" : p.year}</span>
                <h3 className="mt-6 font-display text-[clamp(23px,2.5vw,36px)] font-medium leading-[1.08] tracking-[-.025em]">{p.h[lang]}</h3>
                <p className={`mt-3.5 text-[15px] ${i === 0 ? "text-paper/75" : "text-ink-2"}`}>{p.p[lang]}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {p.s.split(" · ").map((c) => (
                    <li key={c} className={`rounded-md border px-2.5 py-1 font-mono text-[11.5px] ${i === 0 ? "border-paper/20 text-paper/70" : "border-ink/15 text-ink-2"}`}>{c}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* the research underneath */}
          <article className={`${panel} relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[28px] p-6 text-white sm:p-8 lg:p-11`}>
            <img src={asset(featured.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#1C0E1A] via-[#1C0E1A]/80 to-[#1C0E1A]/25" aria-hidden="true" />
            <div className="relative">
              <span className="inline-block rounded-full bg-ochre px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[.12em] text-[#1C0E1A]">{t.work.featuredBadge}</span>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[.16em] text-white/65">{t.work.featuredKicker}</p>
              <h3 className="mt-3 max-w-[20ch] font-display text-[clamp(26px,3.3vw,48px)] font-medium leading-[1.04] tracking-[-.03em]">{t.work.featuredTitle}</h3>
              <p className="mt-4 max-w-[64ch] text-[14.5px] text-white/80 lg:text-[15.5px]">{t.work.featuredBody}</p>
            </div>
          </article>
          <div className="w-px flex-none lg:w-12" aria-hidden="true" />
        </div>

        <div className="wrap mt-7 flex items-center gap-4 font-mono text-[11.5px] tabular-nums text-ink-3 lg:mt-9">
          <span>{String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <span className="relative h-[2px] flex-1 overflow-hidden rounded bg-ink/[.12]"><span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-terracotta" /></span>
        </div>
      </div>
    </section>
  );
}
