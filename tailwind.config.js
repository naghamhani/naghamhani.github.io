/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: v("--paper"), 2: v("--paper-2"), 3: v("--paper-3") },
        ink: { DEFAULT: v("--ink"), 2: v("--ink-2"), 3: v("--ink-3"), bg: v("--ink"), bg2: v("--ink-2") },
                // Accents: warm and lively, but a step down from pure primaries.
        // "soft" is the wash a whole section sits on.
        sun: { DEFAULT: "#F3C653", soft: "#FBEDC4" }, pink: { DEFAULT: "#EF7A66", soft: "#FAD6CE" }, blue: { DEFAULT: "#7F9BE6", soft: "#D8E1F8" },
        lime: { DEFAULT: "#B9D287", soft: "#E4EECD" }, orange: { DEFAULT: "#F0A368", soft: "#F9DFC8" }, grape: { DEFAULT: "#B3A0E4", soft: "#E5DDF7" }, mint: { DEFAULT: "#86CDB6", soft: "#D4EDE5" },
        // Older component names, mapped onto the new palette.
        terracotta: { DEFAULT: "#E2604B", dk: "#C94A37" }, ochre: "#F3C653", wine: "#B3A0E4",
      },
      fontFamily: {
        display: ['Rubik', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        note: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        arabic: ['Tajawal', 'sans-serif'],
      },
      maxWidth: { container: "1240px" },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" }, "50%": { transform: "translateY(-10px) rotate(var(--r,0deg))" } },
        spinslow: { to: { transform: "rotate(360deg)" } },
        wave: { "0%,60%,100%": { transform: "rotate(0)" }, "10%,30%": { transform: "rotate(16deg)" }, "20%,40%": { transform: "rotate(-10deg)" } },
      },
      animation: { bob: "bob 5s ease-in-out infinite", spinslow: "spinslow 18s linear infinite", wave: "wave 2.6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
