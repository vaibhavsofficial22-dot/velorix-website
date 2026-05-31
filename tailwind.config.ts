import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "dark-green": "#1e4514",
        "lime": "#cbec8f",
        "lime-muted": "#a8d470",
        "lime-bright": "#d4f0a0",
        "offwhite": "#f7f6f0",
        "near-black": "#1a1a1a",
        "gray-soft": "#666666",
        "deep-green": "#111e0a",
        "green-light": "#eefae0",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "hero": ["72px", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "hero-mobile": ["38px", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "section": ["56px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: {
        "velorix": "cubic-bezier(0.25, 0.1, 0.25, 1.0)",
      },
      maxWidth: {
        "content": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
