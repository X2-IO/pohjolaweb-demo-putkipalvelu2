import type { Config } from "tailwindcss";

/**
 * Värit luetaan CSS-muuttujista (ks. src/app/globals.css).
 * Paletti: lämmin mustepohja + kupari/messinki/patina + paperi.
 * Brändivärin vaihtaa yhdestä paikasta (globals.css :root).
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        elevated: "var(--color-elevated)",
        paper: "var(--color-paper)",
        ink: "var(--color-ink)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        // Kupari — pääaksentti
        copper: {
          DEFAULT: "var(--color-copper)",
          hover: "var(--color-copper-hover)",
          light: "var(--color-copper-light)",
          soft: "var(--color-copper-soft)",
        },
        // Messinki — leima / toissijainen korostus
        brass: {
          DEFAULT: "var(--color-brass)",
          light: "var(--color-brass-light)",
        },
        // Patina — vihertävä toissijainen
        patina: {
          DEFAULT: "var(--color-patina)",
          light: "var(--color-patina-light)",
          soft: "var(--color-patina-soft)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
      backgroundImage: {
        // Kuparinen metallinhohto CTA-pinnoille ja leimoille
        "copper-sheen":
          "linear-gradient(135deg, #d8965b 0%, #b87333 45%, #8a5224 100%)",
        "brass-sheen":
          "linear-gradient(135deg, #dcbb6a 0%, #c9a24b 50%, #9a7a2e 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
