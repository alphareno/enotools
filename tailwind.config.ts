import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        surface: {
          50: "#f7f6f3",
          100: "#efede8",
          200: "#dfdcd4",
          300: "#c4c0b6",
          400: "#939ba6",
          500: "#6f7883",
          600: "#4a525c",
          700: "#2a313b",
          800: "#1f242c",
          900: "#171b21",
          950: "#0b0d10",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial Narrow", "sans-serif"],
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [typography],
};

export default config;
