"use client";
import Stitch from "./Stitch";
import { bandDiamonds, bandZigzag } from "../lib/stitches";

// An embroidered border between sections; stitches itself across when it enters view.
export default function Band({ variant = "diamonds", tone = "auto", bleed = false }: { variant?: "diamonds" | "zigzag"; tone?: "auto" | "dark"; bleed?: boolean }) {
  const z = variant === "zigzag";
  const band = <Stitch fn={z ? bandZigzag : bandDiamonds} rows={z ? 7 : 7} cell={9} order="cols" duration={1500} tone={tone} className="w-full overflow-hidden" />;
  return bleed ? band : <div className="wrap">{band}</div>;
}
