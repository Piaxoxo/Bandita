import type { Config } from "tailwindcss";

// Brand tokens (Brand Guide, CLAUDE.md §7). Everything else is derived from these.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      creme: "#FCF6EC",
      pink: "#FB003F",
      ink: "#1A1216",
      coral: "#FF8A5B",
      gelb: "#FFC23D",
      teal: "#5FC9BC",
      rose: "#FF5C9E",
      dunkelrose: "#9E3050",
      white: "#ffffff",
      black: "#000000",
    },
    fontFamily: {
      display: ["var(--font-display)", "Bodoni Moda", "serif"],
      sans: ["var(--font-sans)", "Inter", "sans-serif"],
    },
    extend: {
      // One type scale for light and dark chapters (Phase 4): display 18/12/8/5 vw, line 1.8 vw, text 17 px, label 10 px.
      fontSize: {
        "d1": ["clamp(4.5rem, 18vw, 22rem)", { lineHeight: "0.82", letterSpacing: "-0.04em" }],
        "d2": ["clamp(3.2rem, 12vw, 15rem)", { lineHeight: "0.86", letterSpacing: "-0.035em" }],
        "d3": ["clamp(2.4rem, 8vw, 9rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "d4": ["clamp(1.8rem, 5vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "line": ["clamp(1.1rem, 1.8vw, 1.9rem)", { lineHeight: "1.35" }],
        "body": ["1.0625rem", { lineHeight: "1.6" }],
        "label": ["0.625rem", { lineHeight: "1.4", letterSpacing: "0.42em" }],
      },
      spacing: { gutter: "clamp(16px, 2.8vw, 40px)" },
      transitionTimingFunction: { editorial: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
export default config;
