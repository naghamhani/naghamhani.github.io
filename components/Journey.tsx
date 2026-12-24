"use client";
import { useState } from "react";
import { useI18n } from "../i18n";
import { experience } from "../lib/data";
import { asset } from "../asset";
import { Head, Shapes } from "./Bits";

type Kind = "Role" | "Award" | "Fellowship" | "Scholarship" | "Mentorship" | "Education";
interface Entry { kind: Kind; h: string; org: string; date: string; p?: string; chips?: string[]; year?: number; also?: Kind }

const EDUCATION: Entry[] = [
  { kind: "Education", year: 2025, h: "BSc — Data Science & Artificial Intelligence", org: "Al Hussein Technical University (HTU)", date: "2021 — 2025", p: "Graduated with a 3.66 GPA. Capstone: predicting postpartum depression in SWANA women using big data and machine learning.", chips: ["GPA 3.66", "Capstone: Health ML"] },
];
const SCHOLARSHIPS: Entry[] = [
  { kind: "Scholarship", h: "Rania Nimr Abd al-Aal Scholarship", org: "Al Hussein Technical University (HTU)", date: "2023 — 2024", p: "Merit-based scholarship awarded during the Bachelor’s in Data Science & AI.", chips: ["Merit scholarship"] },
  { kind: "Mentorship", year: 2023, h: "Women in Tech Mentorship Program", org: "Zain Jordan", date: "Oct 2022 — Jan 2023", p: "Selected for Zain’s Women in Technology mentorship program, focused on Python and problem solving.", chips: ["Mentorship"] },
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
const ORDER: Kind[] = ["Award", "Role", "Fellowship", "Scholarship", "Mentorship", "Education"];
// Roles that were also fellowships carry both tags in one box.
const alsoFellow = (h: string) => /Fellow/.test(h);
const ALL: Entry[] = [...experience.filter((e) => !/^Mentee/.test(e.h)).map((e) => ({ ...e, kind: "Role" as Kind, also: alsoFellow(e.h) ? ("Fellowship" as Kind) : undefined })), ...EDUCATION, ...HONORS, ...SCHOLARSHIPS];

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

const BADGE: Record<Kind, string> = { Award: "bg-sun", Role: "bg-lime", Fellowship: "bg-pink", Scholarship: "bg-orange", Mentorship: "bg-mint", Education: "bg-grape" };
const ICON: Record<Kind, string> = { Award: "🏆", Role: "💼", Fellowship: "✨", Scholarship: "🎒", Mentorship: "🤝", Education: "🎓" };

// Pick a year; its photo and everything that happened in it show up.
export default function Journey() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const g = GROUPS[i];
  return (
    <section id="experience" className="relative overflow-clip border-y-2 border-ink bg-blue-soft py-20 lg:py-28">
      <Shapes a="bg-pink" b="bg-sun" />
      <div className="wrap relative">
        <Head tag="The journey" tone="bg-lime" note="pick a year ↓">{t.experience.title[0]}{t.experience.title[1]}</Head>

        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Years">
          {GROUPS.map((y, k) => (
            <button key={y.y} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`btn !h-14 flex-none !px-6 !text-[20px] !font-black ${k === i ? "-rotate-3 bg-sun" : "bg-paper"}`}>
              {y.y} <span className="font-mono text-[11px] font-medium opacity-60">{y.items.length}</span>
            </button>
          ))}
        </div>

        <div key={g.y} className="mt-9 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
          <figure className="pop flip-in -rotate-2 self-start bg-white p-3.5 pb-5 lg:sticky lg:top-28">
            <span className="tape" aria-hidden="true" />
            <img src={asset(g.img)} alt="" className="aspect-[4/3] w-full rounded-[14px] border-2 border-ink object-cover" />
            <figcaption className="note mt-3 text-center text-[25px] leading-tight">{g.y}: {g.line}</figcaption>
          </figure>
          <ol className={`grid gap-5 ${g.items.length > 2 ? "sm:grid-cols-2" : "lg:self-center"}`}>
            {g.items.map((e, k) => (
              <li key={e.h} style={{ animationDelay: `${k * 70}ms` }} className={`pop-sm lift flex flex-col bg-white p-5 ${k % 2 ? "slide-r" : "slide-l"}`}>
                <p className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[.08em] text-ink-2">
                  <span className={`rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-[11.5px] font-extrabold tracking-normal text-ink ${BADGE[e.kind]}`}>{ICON[e.kind]} {e.kind}</span>
                  {e.also && <span className={`rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-[11.5px] font-extrabold tracking-normal text-ink ${BADGE[e.also]}`}>{ICON[e.also]} {e.also}</span>}
                  {e.date}
                </p>
                <h3 className="mt-3 font-display text-[19px] font-black leading-[1.15] tracking-[-.015em]">{e.h}</h3>
                <p className="mt-1 text-[13.5px] font-semibold text-ink-2">{e.org}</p>
                {e.p && <p className="mt-2.5 text-[14.5px] text-ink-2">{e.p}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
