"use client";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

// Section heading. "left" stacks it, "split" puts the note on the far side,
// "center" centres everything, so sections do not all open the same way.
export function Head({ tag, tone = "bg-sun", children, note, layout = "left" }: { tag: string; tone?: string; children: ReactNode; note?: string; layout?: "left" | "split" | "center" }) {
  const h2 = "font-display text-[clamp(32px,5vw,68px)] font-black leading-[.98] tracking-[-.03em]";
  if (layout === "center") return (
    <div className="mb-9 text-center lg:mb-12">
      <Reveal as="span" data-fx="pop" className={`tag -rotate-2 ${tone}`}>{tag}</Reveal>
      <Reveal as="h2" delay={0.08} className={`mx-auto mt-5 max-w-[20ch] ${h2}`}>{children}</Reveal>
      {note && <Reveal as="p" delay={0.2} className="note mt-3 text-[clamp(22px,2.4vw,30px)]">{note}</Reveal>}
    </div>
  );
  if (layout === "split") return (
    <div className="mb-9 grid items-end gap-x-10 gap-y-4 lg:mb-12 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <Reveal as="span" data-fx="pop" className={`tag -rotate-2 ${tone}`}>{tag}</Reveal>
        <Reveal as="h2" data-fx="left" delay={0.08} className={`mt-5 max-w-[18ch] ${h2}`}>{children}</Reveal>
      </div>
      {note && <Reveal as="p" data-fx="right" delay={0.2} className="note text-[clamp(22px,2.4vw,30px)] leading-tight lg:pb-2 lg:text-end">{note}</Reveal>}
    </div>
  );
  return (
    <div className="mb-9 lg:mb-12">
      <Reveal as="span" data-fx="pop" className={`tag -rotate-2 ${tone}`}>{tag}</Reveal>
      <Reveal as="h2" data-fx="left" delay={0.08} className={`mt-5 max-w-[18ch] ${h2}`}>{children}</Reveal>
      {note && <Reveal as="p" delay={0.2} className="note mt-3 text-[clamp(22px,2.4vw,30px)]">{note}</Reveal>}
    </div>
  );
}

// A strip of words running across the page.
export function Ticker({ words, tone = "bg-ink text-paper", rev = false }: { words: string[]; tone?: string; rev?: boolean }) {
  const COLORS = ["text-sun", "text-pink", "text-lime", "text-blue", "text-orange"];
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className={`marquee border-y-2 border-ink py-3.5 ${tone}`} aria-hidden="true">
      <div className={`marquee-track ${rev ? "rev" : ""}`}>
        {row.map((w, i) => (
          <span key={i} className="flex flex-none items-center gap-6 pe-6 font-display text-[clamp(18px,2.2vw,28px)] font-black uppercase tracking-[-.01em]">
            {w} <span className={COLORS[i % COLORS.length]}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Loose shapes that drift at their own speed as the section scrolls by.
export function Shapes({ a = "bg-sun", b = "bg-lime", star = "text-ink" }: { a?: string; b?: string; star?: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      <span data-parallax="0.22" className={`floaty absolute right-[3%] top-24 h-24 w-24 rounded-full border-2 border-ink ${a}`} />
      <span data-parallax="-0.14" data-px="0.05" className={`absolute bottom-[18%] left-[2%] h-16 w-16 animate-spinslow rounded-2xl border-2 border-ink ${b}`} />
      <span data-parallax="0.34" className={`absolute right-[9%] top-[46%] animate-spinslow font-display text-[58px] font-black leading-none ${star}`}>✦</span>
    </div>
  );
}
