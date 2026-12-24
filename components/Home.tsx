"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "../i18n";
import { projects, TECH, writings } from "../data";
import { experience } from "../lib/data";
import { asset } from "../asset";
import ThemeToggle from "./ThemeToggle";

const isAward = (c: string) => /place/i.test(c);
const WIN_PHOTOS = ["img/me-with-first-place-winning-check.jpg", "img/hakeem-solo-win-photo-with-ceo-of-ehs-and-marw.jpg", "img/second-place-tahalouf-al-emarate.jpg", "img/dsc07036.jpg"];
const wins = projects.filter((p) => isAward(p.cat.en)).map((p, i) => ({ ...p, img: WIN_PHOTOS[i], place: (p.cat.en.match(/\d(st|nd|rd|th)/i) || [""])[0] }));
const builds = projects.filter((p) => !isAward(p.cat.en) && p.cat.en !== "Fellowship");
const SHOTS = ["img/hakeem-me-presenting.jpg", "img/at-a-trip-for-all-club-members-from-htu-as-a-r.jpg", "img/second-place-tahalouf-al-emarate.jpg"];
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const STAT_TILES = [
  { href: "#about", tone: "bg-blush" },
  { href: "#work", tone: "bg-butter" },
  { href: "#credentials", tone: "bg-lilac" },
  { href: "#experience", tone: "bg-sage" },
];

function Tile({ href, n, label, className = "", order = 0, children }: { href: string; n: string; label: string; className?: string; order?: number; children: ReactNode }) {
  return (
    <a href={href} style={{ animationDelay: `${order * 60}ms` }} className={`tile group ${className}`}>
      <span className="tile-top"><span>{n} · {label}</span><span className="tile-arrow" aria-hidden="true">↗</span></span>
      {children}
    </a>
  );
}

// The whole portfolio on one board. Every tile opens its chapter as a full-screen sheet.
export default function Home() {
  const { t, lang } = useI18n();
  const [w, setW] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setW((x) => (x + 1) % wins.length), 3600);
    return () => clearInterval(id);
  }, []);
  const now = experience[0];
  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 pb-6 pt-3 sm:px-5 sm:pt-4">
      <header className="mb-3 flex items-center justify-between gap-3 px-1 sm:mb-4">
        <a href="#" className="flex min-w-0 items-center gap-3" aria-label="Nagham Alhoubani, home">
          <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-terracotta pb-1 text-[23px] text-white">ن</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[16px] font-semibold tracking-[-.01em]">Nagham Alhoubani</span>
            <span className="block truncate font-mono text-[10.5px] uppercase tracking-[.16em] text-ink-3">{t.footer.tag}</span>
          </span>
        </a>
        <div className="flex flex-none items-center gap-2">
          <button onClick={() => window.dispatchEvent(new Event("cmdk:open"))} className="hidden h-11 items-center gap-2 rounded-full border border-ink/20 px-4 font-mono text-[12px] text-ink-2 transition hover:border-ink hover:text-ink sm:inline-flex" aria-label="Search and quick actions">
            Search <kbd className="rounded border border-ink/20 px-1.5 text-[11px]">⌘K</kbd>
          </button>
          <button onClick={() => window.dispatchEvent(new Event("cmdk:open"))} className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 text-[17px] sm:hidden" aria-label="Search and quick actions">⌕</button>
          <ThemeToggle />
          <a href={asset("/Nagham_Alhoubani_Resume_2026.pdf")} download className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-semibold text-paper transition hover:bg-terracotta hover:text-white">Résumé ↓</a>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        {/* identity */}
        <section className="tile !cursor-default col-span-2 justify-between gap-8 border border-ink/10 bg-white/70 hover:!translate-y-0 dark:bg-paper-2 lg:col-span-7 lg:row-span-2 lg:p-9">
          <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[.16em] text-ink-2">
            <span className="h-2 w-2 animate-pulse2 rounded-full bg-terracotta" /> Open to work · Amman, Jordan
          </p>
          <div>
            <h1 className="font-display text-[clamp(46px,7vw,112px)] font-semibold leading-[.9] tracking-[-.045em]">Nagham <em className="text-terracotta">Alhoubani</em></h1>
            <p className="mt-5 max-w-[22ch] font-display text-[clamp(21px,2.3vw,34px)] font-medium leading-[1.12] tracking-[-.025em]">{t.hero.title[0]}<em className="text-terracotta">{t.hero.title[1]}</em>{t.hero.title[2]}</p>
            <p className="mt-5 max-w-[60ch] text-[15.5px] text-ink-2">{t.hero.lead}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex h-12 items-center gap-2 rounded-full bg-terracotta px-6 text-[15px] font-semibold text-white transition hover:bg-terracotta-dk">{t.hero.seeWork} <span aria-hidden="true">→</span></a>
            <a href="#contact" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink/25 px-6 text-[15px] font-semibold transition hover:border-ink hover:bg-ink hover:text-paper">{t.hero.getInTouch}</a>
          </div>
        </section>

        {/* profile */}
        <Tile href="#about" n="03" label="Profile" order={1} className="on-dark min-h-[300px] text-white lg:col-span-2 lg:row-span-2">
          <img src={asset("img/graduated.jpg")} alt="Nagham in her graduation gown" className="absolute inset-0 -z-10 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-bg/85 via-transparent to-ink-bg/45" aria-hidden="true" />
          <span className="mt-auto font-display text-[19px] font-medium leading-tight">BSc Data Science <em className="block text-ochre">& Artificial Intelligence</em></span>
        </Tile>

        {/* wins */}
        <Tile href="#work" n="02" label="The wins" order={2} className="on-dark min-h-[300px] text-white lg:col-span-3 lg:row-span-2">
          {wins.map((p, i) => (
            <img key={p.img} src={asset(p.img)} alt="" className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 ${i === w ? "opacity-100" : "opacity-0"}`} />
          ))}
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-bg via-ink-bg/35 to-ink-bg/50" aria-hidden="true" />
          <span className="mt-auto block">
            <span className="block font-display text-[clamp(52px,5.4vw,84px)] italic leading-[.85] text-ochre">{wins[w].place}</span>
            <span className="mt-2 block font-display text-[17px] font-medium leading-snug sm:text-[19px]">{wins[w].h[lang]}</span>
            <span className="mt-3 flex gap-1.5" aria-hidden="true">{wins.map((p, i) => <span key={p.img} className={`h-1 rounded-full transition-all duration-500 ${i === w ? "w-7 bg-white" : "w-2.5 bg-white/40"}`} />)}</span>
          </span>
        </Tile>

        {/* numbers */}
        {t.stats.map((s, i) => (
          <a key={s.l} href={STAT_TILES[i].href} style={{ animationDelay: `${(3 + i) * 60}ms` }} className={`tile group min-h-[150px] justify-between lg:col-span-2 ${STAT_TILES[i].tone}`}>
            <span className="font-display text-[clamp(40px,4.4vw,68px)] font-semibold leading-none tracking-[-.04em]">{s.n}</span>
            <span className="text-[13.5px] leading-snug text-ink-2">{s.l}</span>
          </a>
        ))}

        {/* path */}
        <Tile href="#experience" n="04" label="The path" order={7} className="col-span-2 bg-sky lg:col-span-4">
          <span className="mt-auto block pt-6">
            <span className="font-mono text-[11px] uppercase tracking-[.16em] text-ink-2">Now · {now.date}</span>
            <span className="mt-1.5 block font-display text-[clamp(20px,1.9vw,27px)] font-medium leading-tight tracking-[-.02em]">{now.h}</span>
            <span className="mt-4 flex items-center" aria-hidden="true">
              {YEARS.map((y, i) => (
                <span key={y} className="flex flex-1 items-center last:flex-none">
                  <span className={`grid h-7 place-items-center rounded-full px-2 font-mono text-[10.5px] ${i === YEARS.length - 1 ? "bg-ink text-paper" : "border border-ink/25 text-ink-2"}`}>{String(y).slice(2)}</span>
                  {i < YEARS.length - 1 && <span className="h-px flex-1 bg-ink/25" />}
                </span>
              ))}
            </span>
          </span>
        </Tile>

        {/* pictures */}
        <Tile href="#gallery" n="06" label="In pictures" order={8} className="col-span-2 min-h-[260px] border border-ink/10 bg-white/70 dark:bg-paper-2 lg:col-span-5">
          <span className="mt-4 grid flex-1 grid-cols-3 gap-2.5">
            {SHOTS.map((s, i) => (
              <span key={s} className={`relative overflow-hidden rounded-2xl ${i === 1 ? "translate-y-3" : ""}`}>
                <img src={asset(s)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
              </span>
            ))}
          </span>
          <span className="mt-6 block font-display text-[19px] font-medium tracking-[-.015em]">55 photos from <em className="text-terracotta">five years of showing up</em></span>
        </Tile>

        {/* projects */}
        <Tile href="#projects" n="05" label="Projects" order={9} className="col-span-2 border border-ink/10 bg-white/70 dark:bg-paper-2 lg:col-span-3">
          <ul className="mt-5 flex-1 divide-y divide-ink/10">
            {builds.slice(0, 4).map((p) => (
              <li key={p.h.en} className="flex items-baseline justify-between gap-3 py-2.5">
                <span className="truncate font-display text-[16px] font-medium tracking-[-.01em]">{p.h[lang]}</span>
                <span className="flex-none font-mono text-[10.5px] uppercase tracking-[.12em] text-ink-3">{p.cat[lang]}</span>
              </li>
            ))}
          </ul>
          <span className="mt-3 font-mono text-[11.5px] text-terracotta">+ {builds.length - 4} more builds</span>
        </Tile>

        {/* receipts */}
        <Tile href="#credentials" n="07" label="Receipts" order={10} className="min-h-[220px] bg-terracotta text-white lg:col-span-2">
          <span className="mt-auto block font-display text-[clamp(64px,7vw,112px)] italic leading-[.8]">88</span>
          <span className="mt-3 block text-[13.5px] leading-snug text-white/85">certificates and recognitions</span>
        </Tile>

        {/* writing */}
        <Tile href="#writing" n="08" label="Writing" order={11} className="on-dark min-h-[220px] bg-ink-bg text-paper lg:col-span-2">
          <span className="mt-auto block space-y-2.5">
            {writings.map((x) => (
              <span key={x.href} className="block font-display text-[19px] italic leading-tight text-ochre">“{x.title[lang]}”</span>
            ))}
          </span>
          <span className="mt-3 block text-[13.5px] text-paper/70">Two essays, outside the code</span>
        </Tile>

        {/* contact */}
        <Tile href="#contact" n="09" label="Contact" order={12} className="on-dark col-span-2 bg-ink-bg text-paper lg:col-span-8 lg:p-9">
          <span className="mt-8 block font-display text-[clamp(30px,4.4vw,68px)] font-medium leading-[.98] tracking-[-.035em]">{t.contact.title[0]}<em className="text-ochre">{t.contact.title[1]}</em></span>
          <span className="mt-5 block font-mono text-[13px] text-paper/70">naghamhani20@gmail.com · LinkedIn · GitHub</span>
        </Tile>

        {/* toolkit */}
        <section className="tile !cursor-default col-span-2 justify-between gap-5 bg-butter hover:!translate-y-0 lg:col-span-4">
          <p className="tile-top"><span>Toolkit</span><span>{TECH.length} tools</span></p>
          <div className="marquee -mx-6">
            <div className="marquee-track gap-2">
              {[...TECH, ...TECH].map((x, i) => <span key={i} className="flex-none rounded-full border border-ink/20 bg-paper/60 px-3.5 py-1.5 font-mono text-[12px]">{x}</span>)}
            </div>
          </div>
          <p className="text-[13.5px] text-ink-2">Python and R first, then whatever the problem needs.</p>
        </section>
      </div>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11.5px] text-ink-3">
        <span>© {new Date().getFullYear()} · {t.footer.credit}</span>
        <span>{t.contact.loc}</span>
      </footer>
    </main>
  );
}
