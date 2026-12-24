import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Providers from "../components/Providers";
import { asset } from "../asset";

export const metadata: Metadata = {
  title: "Nagham Alhoubani — Data Scientist & AI Engineer",
  description:
    "Nagham Alhoubani — Data Scientist & AI Engineer building evidence-based AI for women's health and social impact. Three-time national competition winner, 9XAI Fellow, Amman, Jordan.",
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = {
  themeColor: "#FFD43B",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;500&family=Tajawal:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
