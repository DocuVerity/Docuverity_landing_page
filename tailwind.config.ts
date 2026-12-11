import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111F",
        muted: "#44546F",
        line: "#CFE0FA",
        soft: "#F2F6FF",
        brand: {
          DEFAULT: "#092342",
          deep: "#07111F",
          mid: "#1260F5",
        },
        accent: {
          DEFAULT: "#1260F5",
          light: "#4B89FA",
          pale: "#E9F1FF",
        },
        navy: {
          950: "#07111F",
          900: "#092342",
          800: "#0B2A50",
          700: "#071F3B",
        },
        royal: {
          600: "#0757E8",
          500: "#1260F5",
          400: "#4B89FA",
          300: "#93BAFD",
          100: "#DCE8FF",
          50: "#EFF5FF",
        },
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
        card: "0 4px 24px rgba(7,17,31,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
        "card-hover": "0 14px 36px rgba(18,96,245,0.12), 0 4px 12px rgba(7,17,31,0.06), inset 0 1px 0 rgba(255,255,255,0.95)",
        glass: "0 8px 32px rgba(7,17,31,0.07), inset 0 1px 0 rgba(255,255,255,0.85)",
        "glass-dark": "0 16px 44px rgba(4,10,22,0.42), inset 0 1px 0 rgba(255,255,255,0.14)",
        button: "0 6px 20px rgba(18,96,245,0.32)",
      },
      borderRadius: {
        button: "10px",
        card: "16px",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards",
        "check-in": "checkIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translate3d(0, 18px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        checkIn: {
          from: { opacity: "0", transform: "scale(0.6)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
