"use client";
import { useI18n } from "../i18n";
import { asset } from "../asset";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Stitch from "./Stitch";
import Band from "./Band";
import { medallion } from "../lib/stitches";

const LINK = "rounded-full border-[1.5px] border-paper/40 px-6 py-3 font-semibold text-paper transition hover:border-paper hover:bg-paper hover:text-ink-bg";

export default function Contact() {
  const { t } = useI18n();
  const [pre, em] = t.contact.title;
  return (
    <section id="contact" className="on-dark cloth-dark relative overflow-hidden text-paper">
      <Band tone="dark" bleed />
      {/* the same pattern as the hero, finished, half off the cloth */}
      <div className="pointer-events-none absolute -end-[180px] top-1/2 hidden w-[640px] -translate-y-1/2 opacity-70 lg:block xl:-end-[110px]">
        <Stitch fn={medallion} cols={45} rows={45} duration={2600} tone="dark" />
      </div>
      <div className="wrap relative py-20 lg:py-32">
        <div className="lg:max-w-[58%]">
          <SectionHead index={t.contact.index} kicker={t.contact.kicker} meta="Open to work" light />
          <Reveal as="h2" className="max-w-[14ch] font-display text-[clamp(38px,6.2vw,86px)] font-medium leading-[1] tracking-[-.035em]">{pre}<em className="italic text-ochre">{em}</em></Reveal>
          <Reveal as="p" delay={0.08} className="mt-7 max-w-[54ch] text-[clamp(15px,1.4vw,18px)] text-paper/75">{t.contact.lead}</Reveal>
          <Reveal delay={0.16} className="mt-10 flex flex-wrap gap-3">
            <a href="mailto:naghamhani20@gmail.com" className="rounded-full bg-terracotta px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta-dk">{t.contact.email} <span aria-hidden="true">→</span></a>
            <a href="https://www.linkedin.com/in/naghamalhoubani/" target="_blank" rel="noopener" className={LINK}>{t.contact.linkedin}</a>
            <a href="https://github.com/naghamhani" target="_blank" rel="noopener" className={LINK}>{t.contact.github}</a>
            <a href="https://www.instagram.com/controversial_idiot/" target="_blank" rel="noopener" className={LINK}>{t.contact.instagram}</a>
            <a href={asset("/Nagham_Alhoubani_Resume_2026.pdf")} download className="rounded-full border-[1.5px] border-ochre px-6 py-3 font-semibold text-ochre transition hover:bg-ochre hover:text-ink-bg">Résumé ↓</a>
          </Reveal>
          <Reveal as="p" delay={0.24} className="mt-10 font-mono text-[12.5px] text-paper/50">{t.contact.loc}</Reveal>
        </div>
      </div>
    </section>
  );
}
