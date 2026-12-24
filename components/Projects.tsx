"use client";
import { useI18n } from "../i18n";
import { projects } from "../data";
import Reveal from "./Reveal";
import { Head, Shapes } from "./Bits";

const builds = projects.filter((p) => !/place/i.test(p.cat.en) && p.cat.en !== "Fellowship");
const EMOJI: Record<string, string> = { "Applied AI": "🤖", "Data Viz": "📈", "Machine Learning": "🧪", "Big Data": "🐘", BI: "💼", Bioinformatics: "🧬", Security: "🔐" };
const TONES = ["bg-sun", "bg-pink", "bg-mint", "bg-grape", "bg-orange", "bg-blue", "bg-sun"];

export default function Projects() {
  const { lang } = useI18n();
  return (
    <section id="projects" className="relative overflow-clip bg-lime-soft py-20 lg:py-28">
      <Shapes a="bg-pink" b="bg-grape" />
      <div className="wrap relative">
        <Head layout="split" tag="Projects" tone="bg-pink" note="the stuff I built when nobody was handing out trophies">Beyond the podium, the builds.</Head>
        <Reveal className="pop overflow-hidden bg-white">
          <ol>
            {builds.map((p, i) => (
              <li key={p.h.en} className="group grid items-center gap-x-6 gap-y-2 border-b-2 border-ink/15 px-5 py-5 transition-colors duration-300 hover:bg-paper-2 sm:px-7 lg:grid-cols-[64px_1fr_1.25fr_auto]">
                <span className={`wig hidden h-12 w-12 place-items-center rounded-2xl border-2 border-ink text-[23px] transition-transform duration-300 group-hover:-rotate-12 lg:grid ${TONES[i]}`} aria-hidden="true">{EMOJI[p.cat.en] || "✨"}</span>
                <div>
                  <p className="font-mono text-[11.5px] font-medium uppercase tracking-[.1em] text-ink-3">{String(i + 1).padStart(2, "0")} · {p.cat[lang]}</p>
                  <h3 className="mt-1 font-display text-[clamp(19px,1.9vw,24px)] font-black leading-[1.12] tracking-[-.02em] transition-transform duration-300 group-hover:translate-x-1.5">{p.h[lang]}</h3>
                </div>
                <p className="text-[15px] text-ink-2">{p.p[lang]}</p>
                <ul className="flex flex-wrap gap-1.5 lg:max-w-[220px] lg:justify-end">{p.s.split(" · ").map((c) => <li key={c} className="chip !bg-paper-2 group-hover:!bg-white">{c}</li>)}</ul>
              </li>
            ))}
          </ol>
          <a href="https://github.com/naghamhani" target="_blank" rel="noopener" className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-ink px-5 py-6 text-paper sm:px-7">
            <span className="note text-[30px] text-sun">want the code?</span>
            <span className="font-display text-[clamp(20px,2.2vw,26px)] font-black">It lives on GitHub <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span></span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
