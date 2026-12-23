"use client";
import Preloader from "../components/Preloader";
import Thread from "../components/Thread";
import Band from "../components/Band";
import Nav from "../components/Nav";
import CommandPalette from "../components/CommandPalette";
import Hero from "../components/Hero";
import Manifesto from "../components/Manifesto";
import Stats from "../components/Stats";
import About from "../components/About";
import Skills from "../components/Skills";
import Work from "../components/Work";
import Chronology from "../components/Chronology";
import Gallery from "../components/Gallery";
import Credentials from "../components/Credentials";
import Writing from "../components/Writing";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <Preloader />
      <Thread />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <CommandPalette />
      <main id="top" className="relative z-10">
        {/* 2 · Hero */}
        <Hero />
        {/* 3 · Transition manifesto */}
        <Manifesto />
        <Stats />
        {/* 4 · About (01) */}
        <About />
        <Band />
        {/* 5 · Skills & tech stack */}
        <Skills />
        {/* 6 · Selected work (02) */}
        <Work />
        {/* 7 · Experience & education (03 / chronology) */}
        <Chronology />
        <Band variant="zigzag" />
        {/* extras — gallery & credentials archive */}
        <Gallery />
        <Credentials />
        <Writing />
        {/* 8 · Contact (04) */}
        <Contact />
      </main>
      {/* 9 · Footer */}
      <Footer />
    </>
  );
}
