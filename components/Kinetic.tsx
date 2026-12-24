"use client";

// A band of oversized moving type between chapters.
export default function Kinetic({ words, rev = false }: { words: string[]; rev?: boolean }) {
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className="overflow-hidden border-y border-ink/10 py-5 lg:py-7" aria-hidden="true">
      <div className={`marquee-track items-center gap-8 lg:gap-12 ${rev ? "rev" : ""}`}>
        {row.map((w, i) => (
          <span key={i} className="flex flex-none items-center gap-8 lg:gap-12">
            <span className={`whitespace-nowrap font-display text-[clamp(44px,8vw,124px)] font-medium italic leading-none tracking-[-.03em] ${i % 2 ? "kinetic-outline" : "text-terracotta"}`}>{w}</span>
            <span className="text-[clamp(18px,2.4vw,34px)] text-ochre">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
