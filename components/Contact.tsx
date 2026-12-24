"use client";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { asset } from "../asset";

const EMAIL = "naghamhani20@gmail.com";

export default function Contact() {
  const { t } = useI18n();
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Amman", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="contact" className="relative overflow-hidden bg-ink pb-8 pt-20 text-paper lg:pt-28">
      <span data-parallax="0.3" className="absolute -right-8 top-16 hidden h-32 w-32 animate-bob rounded-full border-[2.5px] border-paper bg-pink lg:block" aria-hidden="true" />
      <span className="absolute bottom-40 left-10 hidden animate-spinslow font-display text-[60px] font-black leading-none text-sun lg:block" aria-hidden="true">✦</span>
      <p data-px="0.35" className="pointer-events-none absolute -left-[60vw] top-6 whitespace-nowrap font-display text-[clamp(90px,16vw,230px)] font-black uppercase leading-none text-paper/[.07]" aria-hidden="true">say hi ✦ say hi ✦ say hi ✦ say hi ✦ say hi ✦ say hi</p>
      <div className="wrap relative text-center">
        <span className="tag -rotate-2 border-paper bg-lime text-ink !shadow-[3px_3px_0_rgb(var(--paper))]">● open to work</span>
        <h2 className="mx-auto mt-7 max-w-[14ch] font-display text-[clamp(42px,8.2vw,118px)] font-black leading-[.92] tracking-[-.04em]">
          {t.contact.title[0]}<span className="text-sun">{t.contact.title[1]}</span>
        </h2>
        <p className="mx-auto mt-8 max-w-[56ch] text-[17px] text-paper/80">{t.contact.lead}</p>
        <a href={`mailto:${EMAIL}`} data-confetti className="pop-w lift floaty mt-10 inline-flex max-w-full items-center gap-3 bg-pink px-6 py-5 font-display text-[clamp(18px,3.2vw,40px)] font-black tracking-[-.02em] text-ink hover:!shadow-[10px_10px_0_rgb(var(--paper))] sm:px-9">
          <span aria-hidden="true">✉️</span><span className="truncate">{EMAIL}</span>
        </a>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <a href="https://www.linkedin.com/in/naghamalhoubani/" target="_blank" rel="noopener" className="btn border-paper bg-blue text-ink !shadow-[4px_4px_0_rgb(var(--paper))]">{t.contact.linkedin} ↗</a>
          <a href="https://github.com/naghamhani" target="_blank" rel="noopener" className="btn border-paper bg-lime text-ink !shadow-[4px_4px_0_rgb(var(--paper))]">{t.contact.github} ↗</a>
          <a href="https://www.instagram.com/controversial_idiot/" target="_blank" rel="noopener" className="btn border-paper bg-orange text-ink !shadow-[4px_4px_0_rgb(var(--paper))]">{t.contact.instagram} ↗</a>
          <a href={asset("/Nagham_Alhoubani_Resume_2026.pdf")} download className="btn border-paper bg-paper text-ink !shadow-[4px_4px_0_rgb(var(--paper))]">Résumé ↓</a>
        </div>
        <p className="note sway mt-10 text-[28px] text-sun">I reply fast, promise ✌️</p>
      </div>
      <footer className="wrap relative mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t-2 border-paper/20 pt-6 font-mono text-[12px] text-paper/65">
        <span>© {new Date().getFullYear()} · {t.footer.credit}</span>
        <span>{t.contact.loc}</span>
        <span>{clock && `${clock} in Amman`}</span>
      </footer>
    </section>
  );
}
