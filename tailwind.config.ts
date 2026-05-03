import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
        lg: "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        canvas: "var(--canvas)",
        paper: "var(--paper)",
        ink: {
          DEFAULT: "var(--ink)",
          muted: "var(--ink-muted)",
        },
        rule: "var(--rule)",
        signal: {
          DEFAULT: "var(--signal)",
          deep: "var(--signal-deep)",
        },
        moss: "var(--moss)",
        kraft: "var(--kraft)",
        success: "var(--success)",
        warning: "var(--warning)",
        error: "var(--error)",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3.5rem, 8vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "hero-mobile": ["clamp(2.5rem, 10vw, 3.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        h1: ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h3: ["1.5rem", { lineHeight: "1.25" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
      },
      letterSpacing: {
        eyebrow: "0.14em",
      },
      borderRadius: {
        DEFAULT: "4px",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
