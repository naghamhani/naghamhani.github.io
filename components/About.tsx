"use client";
import { useI18n } from "../i18n";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
export default function About() {
  const { t } = useI18n();
  const [pre, em] = t.about.title;
  return (
    <section id="about" className="wrap py-20 lg:py-32">
      <SectionHead index={t.about.index} kicker={t.about.kicker} meta="Amman, Jordan · since 2021" />
      <div className="grid items-start gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32">
          <h2 className="font-display text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.03] tracking-[-.03em]">{pre}<em className="italic text-terracotta">{em}</em></h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {t.about.pills.map((p, i) => (<li key={i} className="rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-[12px] text-ink-2">{p}</li>))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          {t.about.p.map((para, i) => (
            <p key={i} className={i === 0 ? "mb-6 text-[clamp(17px,1.5vw,21px)] leading-[1.6] text-ink" : "mb-5 text-[clamp(15px,1.2vw,17px)] text-ink-2"}>{para}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
