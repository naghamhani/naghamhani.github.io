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
    <section id="projects" className="relative overflow-clip bg-lime py-20 lg:py-28">
      <Shapes a="bg-pink" b="bg-grape" />
      <div className="wrap relative">
        <Head tag="Projects" tone="bg-pink" note="the stuff I built when nobody was handing out trophies">Beyond the podium, the builds.</Head>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {builds.map((p, i) => (
            <Reveal as="article" key={p.h.en} data-fx={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : undefined} delay={(i % 3) * 0.08} className={`pop lift flex flex-col bg-white p-6 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              <div className="flex items-center justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-ink text-[27px] wig ${TONES[i]}`} aria-hidden="true">{EMOJI[p.cat.en] || "✨"}</span>
                <span className="chip">{p.cat[lang]}</span>
              </div>
              <h3 className="mt-5 font-display text-[22px] font-black leading-[1.1] tracking-[-.02em]">{p.h[lang]}</h3>
              <p className="mt-2.5 text-[15px] text-ink-2">{p.p[lang]}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">{p.s.split(" · ").map((c) => <li key={c} className="chip !bg-paper-2">{c}</li>)}</ul>
            </Reveal>
          ))}
          <a href="https://github.com/naghamhani" target="_blank" rel="noopener" className="pop lift flex min-h-[220px] flex-col justify-between bg-ink p-6 text-paper">
            <span className="note text-[34px] text-sun">want the code?</span>
            <span className="font-display text-[26px] font-black leading-tight">It lives on GitHub <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
