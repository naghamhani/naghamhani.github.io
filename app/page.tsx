"use client";
import Preloader from "../components/Preloader";
import CommandPalette from "../components/CommandPalette";
import Home from "../components/Home";
import Sheet from "../components/Sheet";

// One board at home; each chapter opens over it as a full-screen sheet.
export default function Page() {
  return (
    <>
      <Preloader />
      <Home />
      <Sheet />
      <CommandPalette />
    </>
  );
}
