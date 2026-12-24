"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { experience } from "../lib/data";
import { asset } from "../asset";
import Reveal from "./Reveal";

type Kind = "Role" | "Award" | "Fellowship" | "Education";
interface Entry { kind: Kind; h: string; org: string; date: string; p?: string; chips?: string[]; year?: number }

const EDUCATION: Entry[] = [
  { kind: "Education", year: 2025, h: "BSc — Data Science & Artificial Intelligence", org: "Al Hussein Technical University (HTU)", date: "2021 — 2025", p: "Graduated with a 3.66 GPA. Capstone: predicting postpartum depression in SWANA women using big data and machine learning.", chips: ["GPA 3.66", "Capstone: Health ML"] },
];
const SCHOLARSHIPS: Entry[] = [
  { kind: "Fellowship", h: "9XAI Fellowship", org: "9XAI Program", date: "2026", p: "Selected Fellow leading technical initiatives for public-sector digital transformation and content-generation tools.", chips: ["Fellowship", "Applied AI"] },
  { kind: "Fellowship", h: "Advanced Data Analytics Fellowship — Honors", org: "Correlation One", date: "2025 — 2026", p: "Completed the intensive data-analytics fellowship, graduating with Honors.", chips: ["Honors", "Data Analytics"] },
  { kind: "Fellowship", h: "Rania Nimr Abd al-Aal Scholarship", org: "Al Hussein Technical University (HTU)", date: "2023 — 2024", p: "Merit-based scholarship awarded during the Bachelor’s in Data Science & AI.", chips: ["Merit scholarship"] },
  { kind: "Fellowship", h: "Women in Tech Mentorship Program", org: "Zain Jordan", date: "2025 — 2026", p: "Selected for Zain’s specialized professional development and mentorship program.", chips: ["Mentorship"] },
];
const HONORS: Entry[] = [
  { kind: "Award", h: "1st Place — Reproductive Health Solutions", org: "Royal Health Awareness Society", date: "May 2026", p: "1st place for an innovative reproductive-healthcare app tracking patient metrics, predicting physiological patterns, and anonymously aggregating crowdsourced data to close research gaps.", chips: ["1st Place", "HealthTech"] },
  { kind: "Award", h: "3rd Place — The Nur Project · 9th Hakeem Academy Competition", org: "Electronic Health Solutions (EHS)", date: "Oct 2024", p: "3rd place (solo) for an independently developed ML concept predicting and addressing postpartum depression.", chips: ["3rd Place", "Machine Learning"] },
  { kind: "Award", h: "2nd Place — Generative AI Hackathon", org: "Tahaluf Al Emarat Technical Solutions", date: "Jan 2024", p: "2nd place in a high-intensity hackathon hosted at the InterContinental Amman.", chips: ["2nd Place", "Generative AI"] },
  { kind: "Award", h: "2nd Place — HTU AI Hackathon", org: "HTU & KBW", date: "Oct 2024", p: "2nd place developing functional AI-driven traffic solutions.", chips: ["2nd Place", "AI"] },
  { kind: "Award", h: "Two-Time National Math Finalist", org: "HTU Math Marathon", date: "2022 · 2023", p: "Top finalist two years running — Top 20 of 70+ students in the 2022 Spring Math Marathon.", chips: ["Finalist"] },
  { kind: "Award", h: "National Competition Excellence & University Representation", org: "Al Hussein Technical University (HTU)", date: "2024 — 2025", p: "Recognized for back-to-back national victories representing the university across major technical competitions.", chips: ["Excellence Award"] },
  { kind: "Award", h: "Club Admission & Leadership Recognition", org: "Al Hussein Technical University (HTU)", date: "2022", p: "Recognized for active contribution and leadership across ACM and GDVC.", chips: ["Leadership"] },
  { kind: "Award", h: "WikiGap Certificate & UN Women Recognition", org: "UN Women × Swedish Ministry for Foreign Affairs", date: "2021 — 2022", p: "Recognized for technical translation contributions to Wikipedia.", chips: ["Impact"] },
];

const yearOf = (e: Entry) => e.year ?? +(e.date.match(/\d{4}/) || ["0"])[0];
const ORDER: Kind[] = ["Award", "Role", "Fellowship", "Education"];
const ALL: Entry[] = [...experience.map((e) => ({ ...e, kind: "Role" as Kind })), ...EDUCATION, ...HONORS, ...SCHOLARSHIPS];

// One photo and one line per year.
const YEARS: { y: number; img: string; line: string }[] = [
  { y: 2026, img: "img/me-with-first-place-winning-check.jpg", line: "Winner — Reproductive Healthcare Solutions" },
  { y: 2025, img: "img/graduated.jpg", line: "Graduation — and what’s next" },
  { y: 2024, img: "img/hakeem-solo-win-photo-with-ceo-of-ehs-and-marw.jpg", line: "President & PwC Digital Hero" },
  { y: 2023, img: "img/at-a-trip-for-all-club-members-from-htu-as-a-r.jpg", line: "Going deep on data science" },
  { y: 2022, img: "img/with-the-canadian-ambassador-in-her-house-for.jpg", line: "A year of stepping forward" },
  { y: 2021, img: "img/me-heforshe-workshop.jpg", line: "HeForShe (UN Women) — Content Creator" },
];
const GROUPS = YEARS.map((g) => ({
  ...g,
  items: ALL.filter((e) => yearOf(e) === g.y).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind)),
})).filter((g) => g.items.length);

const KIND: Record<Kind, string> = {
  Award: "bg-terracotta text-white",
  Role: "bg-ink text-paper",
  Fellowship: "bg-ochre text-[#2A1726]",
  Education: "bg-wine text-white",
};

// Chapter 4. The year on the left stays put while that year's entries scroll
// past on the right.
export default function Path() {
  const { t } = useI18n();
  const [active, setActive] = useState(GROUPS[0].y);
  const root = useRef<HTMLDivElement>(null);
  const [pre, em] = t.experience.title;

  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>("[data-year]");
    if (!els?.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(+(e.target as HTMLElement).dataset.year!); });
    }, { rootMargin: "-42% 0px -52% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (y: number) => document.getElementById(`y${y}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const cur = GROUPS.find((g) => g.y === active) || GROUPS[0];

  return (
    <section id="experience" className="on-dark cloth-dark text-paper">
      <div className="wrap py-20 lg:py-32">
        <div className="mb-12 grid gap-x-16 gap-y-5 lg:mb-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <Reveal as="p" className="pixel-head mb-5 text-[11px] text-ochre">04 · {t.experience.kicker}</Reveal>
            <Reveal as="h2" className="max-w-[18ch] font-display text-[clamp(34px,5.2vw,78px)] font-medium leading-[.98] tracking-[-.035em]">{pre}<em className="italic text-ochre">{em}</em></Reveal>
          </div>
          <Reveal as="p" delay={0.06} className="max-w-[46ch] text-[clamp(15px,1.3vw,18px)] text-paper/70">{t.experience.intro}</Reveal>
        </div>

        <div ref={root} className="grid gap-x-16 lg:grid-cols-[.85fr_1.15fr]">
          {/* pinned year */}
          <div className="hidden lg:block">
            <div className="sticky top-24 flex h-[calc(100vh-8rem)] max-h-[760px] gap-6">
              <ol className="flex flex-col justify-center gap-1">
                {GROUPS.map((g) => (
                  <li key={g.y}>
                    <button onClick={() => go(g.y)} aria-current={g.y === active} className={`flex items-center gap-3 py-1.5 font-mono text-[12px] tabular-nums transition ${g.y === active ? "text-ochre" : "text-paper/40 hover:text-paper"}`}>
                      <span className={`h-px transition-all duration-500 ${g.y === active ? "w-9 bg-ochre" : "w-4 bg-paper/30"}`} aria-hidden="true" />
                      {g.y}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="relative flex-1 overflow-hidden rounded-[26px]">
                  {GROUPS.map((g) => (
                    <img key={g.y} src={asset(g.img)} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${g.y === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
                  ))}
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1C0E1A] via-[#1C0E1A]/20 to-transparent" aria-hidden="true" />
                  <span key={active} className="fade-up absolute bottom-3 start-6 font-display text-[clamp(110px,13vw,200px)] font-medium italic leading-[.8] tracking-[-.06em] text-ochre">{String(active).slice(2)}<span className="text-[.32em] not-italic tracking-normal text-paper/70">’</span></span>
                </div>
                <p key={`l${active}`} className="fade-up mt-5 font-display text-[22px] font-medium leading-tight tracking-[-.015em]">{cur.line}</p>
                <p className="mt-1.5 font-mono text-[11.5px] uppercase tracking-[.16em] text-paper/45">{active} · {cur.items.length} {cur.items.length === 1 ? "entry" : "entries"}</p>
              </div>
            </div>
          </div>

          {/* the entries */}
          <div>
            {GROUPS.map((g) => (
              <div key={g.y} id={`y${g.y}`} data-year={g.y} className="scroll-mt-24 border-t border-paper/[.12] pb-14 pt-7 first:border-t-0 first:pt-0 lg:pb-24">
                <div className="mb-7 lg:hidden">
                  <div className="relative h-[230px] overflow-hidden rounded-[22px]">
                    <img src={asset(g.img)} alt="" loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#1C0E1A] to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-2 start-5 font-display text-[92px] font-medium italic leading-[.8] tracking-[-.06em] text-ochre">{g.y}</span>
                  </div>
                  <p className="mt-4 font-display text-[21px] font-medium leading-tight">{g.line}</p>
                </div>
                <ul className="flex flex-col gap-4">
                  {g.items.map((e, i) => (
                    <Reveal as="li" key={e.h} delay={(i % 3) * 0.05} className="group rounded-[22px] border border-paper/[.12] bg-paper/[.045] p-6 transition duration-300 hover:border-ochre/50 hover:bg-paper/[.08] sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[.12em] ${KIND[e.kind]}`}>{e.kind}</span>
                        <span className="font-mono text-[11.5px] uppercase tracking-[.1em] text-paper/50">{e.date}</span>
                      </div>
                      <h3 className="mt-4 font-display text-[clamp(20px,1.9vw,26px)] font-medium leading-[1.15] tracking-[-.015em]">{e.h}</h3>
                      <p className="mt-1.5 font-mono text-[11.5px] uppercase tracking-[.08em] text-ochre/90">{e.org}</p>
                      {e.p && <p className="mt-3 text-[14.5px] text-paper/70">{e.p}</p>}
                      {e.chips && e.chips.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {e.chips.map((c) => <li key={c} className="rounded-md border border-paper/[.18] px-2.5 py-1 font-mono text-[11px] text-paper/65">{c}</li>)}
                        </ul>
                      )}
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
