"use client";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

// Section heading: a tilted label sticker, then the big line.
export function Head({ tag, tone = "bg-sun", children, note }: { tag: string; tone?: string; children: ReactNode; note?: string }) {
  return (
    <div className="mb-10 lg:mb-14">
      <Reveal as="span" data-fx="pop" className={`tag -rotate-2 ${tone}`}>{tag}</Reveal>
      <Reveal as="h2" data-fx="left" delay={0.08} className="mt-5 max-w-[18ch] font-display text-[clamp(34px,5.6vw,76px)] font-black leading-[.98] tracking-[-.03em]">{children}</Reveal>
      {note && <Reveal as="p" delay={0.2} className="note mt-3 text-[clamp(22px,2.4vw,30px)]">{note}</Reveal>}
    </div>
  );
}

// A strip of words running across the page.
export function Ticker({ words, tone = "bg-ink text-paper", rev = false }: { words: string[]; tone?: string; rev?: boolean }) {
  const COLORS = ["text-sun", "text-pink", "text-lime", "text-blue", "text-orange"];
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className={`marquee border-y-[2.5px] border-ink py-3.5 ${tone}`} aria-hidden="true">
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
      <span data-parallax="0.22" className={`floaty absolute right-[3%] top-24 h-24 w-24 rounded-full border-[2.5px] border-ink ${a}`} />
      <span data-parallax="-0.14" data-px="0.05" className={`absolute bottom-[18%] left-[2%] h-16 w-16 animate-spinslow rounded-2xl border-[2.5px] border-ink ${b}`} />
      <span data-parallax="0.34" className={`absolute right-[9%] top-[46%] animate-spinslow font-display text-[58px] font-black leading-none ${star}`}>✦</span>
    </div>
  );
}
