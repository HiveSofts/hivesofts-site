import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/*",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "canvas-white": "#ffffff",
        "paper-mist": "#f5f5f5",
        ash: "#e5e5e5",
        smoke: "#d4d4d4",
        "midnight-ink": "#0a0a0a",
        charcoal: "#171717",
        graphite: "#262626",
        slate: "#404040",
        steel: "#525252",
        fog: "#737373",
        silver: "#a3a3a3",
        "electric-blue": "#2563eb",
        "deep-sapphire": "#1e40af",
        "soft-mint": "#dcfce7",
        "vivid-green": "#16a34a",
        tangerine: "#ea580c",
        lavender: "#7c3aed",
      },
      fontFamily: {
        inter: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: {
        tags: "9999px",
        cards: "12px",
        inputs: "6px",
        buttons: "8px",
        "large-cards": "16px",
      },
      boxShadow: {
        subtle: "rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
        "subtle-2": "rgba(0, 0, 0, 0.1) 0px 0px 0px 4px",
        sm2: "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px",
        md: "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px",
      },
      maxWidth: {
        page: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
