"use client";
import Preloader from "../components/Preloader";
import CommandPalette from "../components/CommandPalette";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Wins from "../components/Wins";
import About from "../components/About";
import Journey from "../components/Journey";
import Projects from "../components/Projects";
import Gallery from "../components/Gallery";
import Receipts from "../components/Receipts";
import Writing from "../components/Writing";
import Contact from "../components/Contact";
import { Ticker } from "../components/Bits";
import Motion from "../components/Motion";
import { useI18n } from "../i18n";

export default function Page() {
  const { t } = useI18n();
  return (
    <>
      <Preloader />
      <Motion />
      <Nav />
      <CommandPalette />
      <main>
        <Hero />
        <Ticker words={t.hero.proof} />
        <Wins />
        <Ticker words={["Find the gap", "Gather the evidence", "Build the model", "Hand people something useful"]} tone="bg-sun text-ink" rev />
        <About />
        <Journey />
        <Projects />
        <Gallery />
        <Receipts />
        <div className="border-y-[2.5px] border-ink bg-orange"><Writing /></div>
        <Contact />
      </main>
    </>
  );
}
