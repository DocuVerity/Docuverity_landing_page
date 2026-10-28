import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101B36",
        muted: "#465571",
        line: "#DCE5F5",
        soft: "#F3F7FF",
        brand: {
          DEFAULT: "#082B78",
          deep: "#061847",
          mid: "#1749B5",
        },
        accent: {
          DEFAULT: "#2563EB",
          pale: "#EAF1FF",
        },
        navy: "#0b1f38",
        success: {
          DEFAULT: "#16A34A",
          pale: "#E8F7EE",
        },
        warning: {
          DEFAULT: "#B45309",
          pale: "#FEF3C7",
        },
        danger: {
          DEFAULT: "#B91C1C",
          pale: "#FEE2E2",
        },
      },
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        heading: ["'Manrope'", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 12px 36px rgba(16, 42, 76, 0.07)",
        "card-hover": "0 16px 40px rgba(8, 43, 120, 0.12)",
        button: "0 7px 18px rgba(37, 99, 235, 0.22)",
      },
      borderRadius: {
        button: "8px",
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
