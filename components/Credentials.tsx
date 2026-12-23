"use client";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { credentials } from "../data";
import { asset } from "../asset";
import { useLightbox } from "../lightbox";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const CATS = ["all", "data", "award", "impact"] as const;
const INITIAL = 8; // two rows on desktop; the rest sit behind "Show all"
type Cat = (typeof CATS)[number];

export default function Credentials() {
  const { t, lang } = useI18n();
  const { open } = useLightbox();
  const [filter, setFilter] = useState<Cat>("all");
  const [expanded, setExpanded] = useState(false);
  const shown = useMemo(
    () =>
      credentials
        .filter((c) => filter === "all" || c.cat === filter)
        .sort((a, b) => (b.sort || b.date * 100 || 0) - (a.sort || a.date * 100 || 0)),
    [filter]
  );
  const visible = expanded ? shown : shown.slice(0, INITIAL);
  const hidden = shown.length - visible.length;
  return (
    <section id="credentials" className="border-y border-ink/10 bg-paper-2/60"><div className="wrap py-20 lg:py-32">
      <SectionHead index={t.credentials.index} kicker={t.credentials.kicker} meta="88 credentials" />
      <Reveal as="h2" className="font-display text-[clamp(32px,4.8vw,66px)] font-medium leading-[1.02] tracking-[-.03em]">{t.credentials.title}</Reveal>
      <Reveal as="p" delay={0.08} className="mt-4 max-w-[62ch] text-[clamp(15px,1.3vw,18px)] text-ink-2">{t.credentials.intro}</Reveal>
      <div className="my-8 flex flex-wrap items-center gap-2.5">
        {CATS.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-2 font-mono text-[13px] transition ${filter === c ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 text-ink-2 hover:border-ink"}`}>{t.credentials.filters[c]}</button>
        ))}
        <span className="ms-auto font-mono text-[12px] text-ink-3">{visible.length} / {shown.length}</span>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((c, i) => {
          const cover = c.cover || c.img || "";
          const items = c.set ? c.set : [{ src: c.img, cap: { en: `${c.title.en} — ${c.issuer.en}`, ar: `${c.title.ar} — ${c.issuer.ar}` } }];
          const cardCls = "group relative flex w-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-paper text-start transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_46px_-34px_rgba(42,23,38,.5)]";
          const body = (
            <>
              {c.badge && <span className="absolute end-2.5 top-2.5 z-10 grid h-7 min-w-7 place-items-center rounded-full bg-terracotta px-2 font-mono text-[13px] text-white shadow-[0_6px_16px_-6px_rgba(199,41,94,.8)]">{c.badge}</span>}
              {c.date && <span className="absolute start-2.5 top-2.5 z-10 rounded-full bg-ink-bg/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">{c.date}</span>}
              {c.doc
                ? <span className="flex aspect-[4/3] w-full items-center justify-center bg-white font-mono text-[13px] uppercase tracking-wide text-ink-2 transition duration-500 group-hover:scale-105">.{c.doc}</span>
                : <img src={asset(cover)} alt={c.title[lang]} loading="lazy" className="aspect-[4/3] w-full bg-white object-contain transition duration-500 group-hover:scale-105" />}
              <span className="flex flex-col gap-1 p-4 text-[12.5px] text-ink-2">
                <strong className="font-display text-[15.5px] font-medium tracking-[-.01em] text-ink">{c.title[lang]}</strong>
                {c.issuer[lang]}{c.set ? ` · ${t.ui.viewAll} →` : ""}
              </span>
            </>
          );
          return (
            <Reveal key={c.title.en} delay={(i % 4) * 0.05}>
              {c.href
                ? <a href={asset(c.href)} target="_blank" rel="noopener noreferrer" className={cardCls}>{body}</a>
                : <button onClick={() => open(items, 0)} className={cardCls}>{body}</button>}
            </Reveal>
          );
        })}
      </div>
      {(hidden > 0 || (expanded && shown.length > INITIAL)) && (
        <div className="relative mt-10 flex justify-center">
          <span className="stitch-rule absolute inset-x-0 top-1/2 text-ink/20" aria-hidden="true" />
          <button
            onClick={() => {
              if (expanded) document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" });
              setExpanded((e) => !e);
            }}
            aria-expanded={expanded}
            className="relative inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-paper px-6 py-3 font-mono text-[13px] font-medium transition hover:bg-ink hover:text-paper"
          >
            {expanded ? "Show fewer" : `Show all ${shown.length}`}
            <span aria-hidden="true" className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}>↓</span>
          </button>
        </div>
      )}
    </div></section>
  );
}
