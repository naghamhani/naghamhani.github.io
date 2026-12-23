"use client";
import Stitch from "./Stitch";
import { star } from "../lib/stitches";

interface SectionHeadProps {
  index: string;
  kicker: string;
  meta?: string;
  light?: boolean;
}

export default function SectionHead({ index, kicker, meta, light = false }: SectionHeadProps) {
  return (
    <div className="mb-9 flex items-center gap-3.5 lg:mb-12">
      <Stitch fn={star} cols={9} rows={9} cell={3.4} duration={700} tone={light ? "dark" : "auto"} className="flex-none" />
      {/^\d+$/.test(index) && <span className="font-pixel text-[11px] text-terracotta">{index}</span>}
      <span className={`pixel-head text-[11px] ${light ? "text-paper/80" : "text-ink-2"}`}>{kicker}</span>
      <span className={`stitch-rule min-w-6 flex-1 ${light ? "text-paper/20" : "text-ink/20"}`} aria-hidden="true" />
      {meta && <span className={`hidden font-mono text-[11px] uppercase tracking-[.18em] sm:block ${light ? "text-paper/50" : "text-ink-3"}`}>{meta}</span>}
    </div>
  );
}
