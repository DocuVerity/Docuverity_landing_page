import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        muted: "#465571",
        line: "#D4DFEF",
        soft: "#F4F8FF",
        brand: {
          DEFAULT: "#0A1F44",
          deep: "#060E24",
          mid: "#1749B5",
        },
        accent: {
          DEFAULT: "#2563EB",
          light: "#60A5FA",
          pale: "#EBF2FF",
        },
        navy: {
          950: "#060E24",
          900: "#0A1F44",
          800: "#0F2D5E",
          700: "#163D7A",
        },
        royal: {
          600: "#1F6FEB",
          500: "#2563EB",
          400: "#60A5FA",
          300: "#93C5FD",
          100: "#DBEAFE",
          50: "#EFF6FF",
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
        card: "0 1px 3px rgba(10,31,68,0.04), 0 8px 32px rgba(10,31,68,0.06)",
        "card-hover": "0 4px 12px rgba(10,31,68,0.06), 0 16px 48px rgba(10,31,68,0.10)",
        button: "0 4px 14px rgba(37,99,235,0.25)",
        glow: "0 0 40px rgba(37,99,235,0.15)",
        "glow-strong": "0 0 60px rgba(37,99,235,0.30)",
      },
      borderRadius: {
        button: "10px",
        card: "14px",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        drift: "drift 16s ease-in-out infinite",
        "drift-reverse": "drift 20s ease-in-out infinite reverse",
        aurora: "aurora 8s ease-in-out infinite alternate",
        shine: "shine 1.5s ease-in-out",
        "gradient-flow": "gradientFlow 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "check-in": "checkIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(-12px,10px) scale(1.03)" },
        },
        aurora: {
          "0%": { transform: "translate(0,0) rotate(0deg) scale(1)" },
          "100%": { transform: "translate(30px,-20px) rotate(3deg) scale(1.1)" },
        },
        shine: {
          "0%": { left: "-100%" },
          "100%": { left: "200%" },
        },
        gradientFlow: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(37,99,235,0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(37,99,235,0.35)" },
        },
        checkIn: {
          from: { opacity: "0", transform: "scale(0.5)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
