"use client";
import Preloader from "../components/Preloader";
import Nav from "../components/Nav";
import CommandPalette from "../components/CommandPalette";
import Opening from "../components/Opening";
import Kinetic from "../components/Kinetic";
import Wins from "../components/Wins";
import Profile from "../components/Profile";
import Path from "../components/Path";
import Projects from "../components/Projects";
import Wall from "../components/Wall";
import Receipts from "../components/Receipts";
import Writing from "../components/Writing";
import Closing from "../components/Closing";
import { useI18n } from "../i18n";

// The site reads as nine chapters, each with its own way of moving.
export default function Page() {
  const { t } = useI18n();
  return (
    <>
      <Preloader />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <CommandPalette />
      <main className="relative z-10">
        <Opening />
        <Kinetic words={t.hero.proof} />
        <Wins />
        <Profile />
        <Path />
        <Projects />
        <Kinetic words={t.about.pills} rev />
        <Wall />
        <Receipts />
        <Writing />
        <Closing />
      </main>
    </>
  );
}
