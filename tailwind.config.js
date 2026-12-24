/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette is driven by CSS variables (see globals.css) so a `.dark`
        // class on <html> inverts the paper/ink families site-wide.
        paper: { DEFAULT: v("--paper"), 2: v("--paper-2"), 3: v("--paper-3") },
        ink: { DEFAULT: v("--ink"), 2: v("--ink-2"), 3: v("--ink-3"), bg: v("--ink-bg"), bg2: v("--ink-bg2") },
        // Names are historical: terracotta = raspberry (the accent), ochre = soft pink for dark surfaces, wine = plum.
        terracotta: { DEFAULT: "#B5326C", dk: "#962555" },
        ochre: "#F4B8CB",
        wine: "#5E1F4A",
        // Pastel tile colours; they deepen in dark mode (see globals.css).
        blush: v("--blush"), lilac: v("--lilac"), butter: v("--butter"), sage: v("--sage"), sky: v("--sky"),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        pixel: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        arabic: ['Tajawal', '"Hanken Grotesk"', 'sans-serif'],
      },
      maxWidth: { container: "1280px" },
      transitionTimingFunction: { brand: "cubic-bezier(.2,.7,.2,1)" },
      keyframes: {
        pulse2: { "0%": { boxShadow: "0 0 0 0 rgba(181,50,108,.5)" }, "70%": { boxShadow: "0 0 0 12px rgba(181,50,108,0)" }, "100%": { boxShadow: "0 0 0 0 rgba(181,50,108,0)" } },
        drift: { "0%": { transform: "translate3d(0,0,0) scale(1)" }, "100%": { transform: "translate3d(2.5%,-2%,0) scale(1.06)" } },
      },
      animation: { pulse2: "pulse2 2.4s infinite", drift: "drift 22s ease-in-out infinite alternate" },
    },
  },
  plugins: [],
};
