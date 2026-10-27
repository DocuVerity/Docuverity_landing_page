import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          950: "#070e1c",
          900: "#0b1b3d",
          800: "#142852",
          700: "#1e376d",
          600: "#2a4d94",
          500: "#3d64b8",
        },
        gold: {
          50: "#fdfbf7",
          100: "#fcf6e8",
          200: "#f6e8c3",
          300: "#eed596",
          400: "#dfb962",
          500: "#c5a059",
          600: "#a68038",
          700: "#856226",
          800: "#63471c",
          900: "#443013",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        "great-vibes": ["var(--font-great-vibes)", "cursive"],
        cormorant: ["var(--font-cormorant)", "serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
