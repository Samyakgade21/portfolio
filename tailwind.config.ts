import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        xs:   ["0.75rem",  { lineHeight: "1.5" }],
        sm:   ["0.875rem", { lineHeight: "1.5" }],
        base: ["1rem",     { lineHeight: "1.5" }],
        lg:   ["1.25rem",  { lineHeight: "1.4", fontWeight: "500" }],
        xl:   ["1.5rem",   { lineHeight: "1.3", fontWeight: "600" }],
        "2xl":["2rem",     { lineHeight: "1.2", fontWeight: "700" }],
        "3xl":["2.5rem",   { lineHeight: "1.15", fontWeight: "700" }],
      },
      spacing: {
        1:  "4px",
        2:  "8px",
        3:  "12px",
        4:  "16px",
        6:  "24px",
        8:  "32px",
        12: "48px",
        16: "64px",
      },
      colors: {
        neutral: {
          50:  "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          400: "#a1a1aa",
          600: "#52525b",
          800: "#27272a",
          950: "#09090b",
        },
        primary: {
          50:  "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        success: { 500: "#22c55e" },
        warning: { 400: "#facc15" },
        error:   { 500: "#ef4444" },
        info:    { 400: "#38bdf8" },
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.08)",
        elevated: "0 8px 24px rgba(0,0,0,0.12)",
      },
      maxWidth: {
        content: "1200px",
      },
      letterSpacing: {
        tight: "-0.01em",
      },
    },
  },
  plugins: [],
};

export default config;
