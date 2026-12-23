"use client";
import { useI18n } from "../i18n";
import { experience } from "../lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const EDUCATION = [
  {
    h: "BSc — Data Science & Artificial Intelligence",
    org: "Al Hussein Technical University (HTU)",
    date: "2021 — 2025",
    p: "Graduated with a 3.66 GPA. Capstone: predicting postpartum depression in SWANA women using big data and machine learning.",
    chips: ["GPA 3.66", "Capstone: Health ML"],
  },
];

const SCHOLARSHIPS = [
  { h: "9XAI Fellowship", org: "9XAI Program", date: "2026", p: "Selected Fellow leading technical initiatives for public-sector digital transformation and content-generation tools.", chips: ["Fellowship", "Applied AI"] },
  { h: "Advanced Data Analytics Fellowship — Honors", org: "Correlation One", date: "2025 — 2026", p: "Completed the intensive data-analytics fellowship, graduating with Honors.", chips: ["Honors", "Data Analytics"] },
  { h: "Rania Nimr Abd al-Aal Scholarship", org: "Al Hussein Technical University (HTU)", date: "2023 — 2024", p: "Merit-based scholarship awarded during the Bachelor’s in Data Science & AI.", chips: ["Merit scholarship"] },
  { h: "Women in Tech Mentorship Program", org: "Zain Jordan", date: "2025 — 2026", p: "Selected for Zain’s specialized professional development and mentorship program.", chips: ["Mentorship"] },
];

const HONORS = [
  { h: "1st Place — Reproductive Health Solutions", org: "Royal Health Awareness Society", date: "May 2026", p: "1st place for an innovative reproductive-healthcare app tracking patient metrics, predicting physiological patterns, and anonymously aggregating crowdsourced data to close research gaps.", chips: ["1st Place", "HealthTech"] },
  { h: "3rd Place — The Nur Project · 9th Hakeem Academy Competition", org: "Electronic Health Solutions (EHS)", date: "Oct 2024", p: "3rd place (solo) for an independently developed ML concept predicting and addressing postpartum depression.", chips: ["3rd Place", "Machine Learning"] },
  { h: "2nd Place — Generative AI Hackathon", org: "Tahaluf Al Emarat Technical Solutions", date: "Jan 2024", p: "2nd place in a high-intensity hackathon hosted at the InterContinental Amman.", chips: ["2nd Place", "Generative AI"] },
  { h: "2nd Place — HTU AI Hackathon", org: "HTU & KBW", date: "Oct 2024", p: "2nd place developing functional AI-driven traffic solutions.", chips: ["2nd Place", "AI"] },
  { h: "Two-Time National Math Finalist", org: "HTU Math Marathon", date: "2022 · 2023", p: "Top finalist two years running — Top 20 of 70+ students in the 2022 Spring Math Marathon.", chips: ["Finalist"] },
  { h: "National Competition Excellence & University Representation", org: "Al Hussein Technical University (HTU)", date: "2024 — 2025", p: "Recognized for back-to-back national victories representing the university across major technical competitions.", chips: ["Excellence Award"] },
  { h: "Club Admission & Leadership Recognition", org: "Al Hussein Technical University (HTU)", date: "2022", p: "Recognized for active contribution and leadership across ACM and GDVC.", chips: ["Leadership"] },
  { h: "WikiGap Certificate & UN Women Recognition", org: "UN Women × Swedish Ministry for Foreign Affairs", date: "2021 — 2022", p: "Recognized for technical translation contributions to Wikipedia.", chips: ["Impact"] },
];

interface ChronoEntry {
  h: string;
  org: string;
  date: string;
  p?: string;
  chips?: string[];
}

function Entry({ item, accent }: { item: ChronoEntry; accent: boolean }) {
  return (
    <Reveal as="li" className="group relative grid gap-x-8 gap-y-2 pb-10 ps-7 last:pb-0 md:grid-cols-[150px_1fr] md:ps-9">
      {/* rail dot */}
      <span
        aria-hidden="true"
        className={`absolute -start-[5px] top-[8px] h-[10px] w-[10px] rotate-45 rounded-[2px] ring-4 ring-paper transition-transform duration-300 group-hover:scale-150 ${accent ? "bg-terracotta" : "bg-ochre"}`}
      />
      <div>
        <span className={`pixel-head inline-block whitespace-nowrap rounded px-2.5 py-1 text-[10px] ${accent ? "bg-terracotta/12 text-terracotta" : "bg-ochre/15 text-ochre"}`}>
          {item.date}
        </span>
      </div>
      <div>
        <h3 className="max-w-[40ch] font-display text-[clamp(20px,1.9vw,25px)] font-medium leading-[1.15] tracking-[-.015em] transition-colors duration-300 group-hover:text-terracotta">
          {item.h}
        </h3>
        <p className="mt-1.5 font-mono text-[12px] uppercase tracking-[.08em] text-ink-3">{item.org}</p>
        {item.p && <p className="mt-3 max-w-[62ch] text-[15px] text-ink-2">{item.p}</p>}
        {item.chips && item.chips.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.chips.map((c: string, i: number) => (
              <li key={i} className="rounded-md border border-ink/15 bg-paper px-2.5 py-1 font-mono text-[11.5px] text-ink-2">{c}</li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

function Group({ n, label, items, accent }: { n: string; label: string; items: ChronoEntry[]; accent: boolean }) {
  return (
    <div className="grid gap-x-12 gap-y-6 border-t border-ink/12 py-10 lg:grid-cols-[minmax(200px,.32fr)_1fr] lg:py-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[13px] text-terracotta">{n}</span>
          <h3 className="pixel-head text-[12px] text-ink">{label}</h3>
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[.18em] text-ink-3">
          {items.length} {items.length === 1 ? "entry" : "entries"}
        </p>
      </div>
      <ol className="relative">
        <span className="stitch-rail absolute bottom-0 start-0 top-2 -translate-x-1/2 text-ink/25" aria-hidden="true" />
        {items.map((e, i) => (
          <Entry key={i} item={e} accent={accent} />
        ))}
      </ol>
    </div>
  );
}

export default function Chronology() {
  const { t } = useI18n();
  const [pre, em] = t.experience.title;
  return (
    <section id="experience">
      <div className="wrap py-20 lg:py-32">
        <SectionHead index={t.experience.index} kicker="Chronology" meta="active since 2021" />
        <Reveal as="h2" className="max-w-[20ch] font-display text-[clamp(32px,4.8vw,66px)] font-medium leading-[1.02] tracking-[-.03em]">
          {pre}<em className="italic text-terracotta">{em}</em>
        </Reveal>
        <Reveal as="p" delay={0.06} className="mb-12 mt-4 max-w-[58ch] text-[clamp(15px,1.3vw,18px)] text-ink-2 lg:mb-16">{t.experience.intro}</Reveal>

        <Group n="A" label="Experience" items={experience} accent={false} />
        <Group n="B" label="Education" items={EDUCATION} accent />
        <Group n="C" label="Honors & Awards" items={HONORS} accent />
        <Group n="D" label="Scholarships & Fellowships" items={SCHOLARSHIPS} accent={false} />
      </div>
    </section>
  );
}
