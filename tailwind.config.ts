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
        primary: {
          DEFAULT: "#E63946",
          dark: "#C1121F",
          light: "#FF6B6B",
        },
        secondary: {
          DEFAULT: "#FFBE0B",
          dark: "#E5A800",
        },
        accent: {
          DEFAULT: "#FF69B4",
          alt: "#7B2FF7",
        },
        candy: {
          bg: "#FFFDF7",
          cream: "#FFF5E6",
          dark: "#1A0A0E",
        },
        chocolate: {
          DEFAULT: "#2D1B14",
          light: "#6B5B54",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "sans-serif"],
        body: ["var(--font-nunito-sans)", "sans-serif"],
      },
      fontSize: {
        "hero": "clamp(2.5rem, 1.5rem + 5vw, 5rem)",
        "3xl-fluid": "clamp(1.75rem, 1.2rem + 2.5vw, 3rem)",
        "2xl-fluid": "clamp(1.5rem, 1rem + 2vw, 2.25rem)",
        "xl-fluid": "clamp(1.25rem, 1rem + 1vw, 1.5rem)",
        "base-fluid": "clamp(0.938rem, 0.875rem + 0.3vw, 1.063rem)",
      },
      boxShadow: {
        "card": "0 2px 8px -2px rgba(230, 57, 70, 0.08), 0 8px 24px -4px rgba(45, 27, 20, 0.06)",
        "card-hover": "0 4px 16px -2px rgba(230, 57, 70, 0.15), 0 16px 40px -8px rgba(45, 27, 20, 0.10)",
        "button": "0 2px 8px -2px rgba(230, 57, 70, 0.25)",
        "whatsapp": "0 4px 16px rgba(37, 211, 102, 0.35)",
      },
      animation: {
        "bounce-slow": "bounce 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        "pulse-ring": "pulse-ring 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(5deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.5)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
