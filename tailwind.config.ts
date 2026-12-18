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
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "sans-serif",
        ],
        mono: [
          '"SF Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        obsidian: "#000000",
        titanium: {
          950: "#070709",
          900: "#0d0d11",
          850: "#131318",
          800: "#1a1a21",
          700: "#272730",
        },
        champagne: {
          200: "#f3e5be",
          300: "#e6cd8a",
          400: "#d4af37",
          500: "#b89225",
        },
      },
      backgroundImage: {
        "apple-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 175, 55, 0.14), rgba(41, 151, 255, 0.06) 45%, transparent 75%)",
        "titanium-sheen":
          "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.05) 100%)",
      },
      boxShadow: {
        "apple-card":
          "0 0 0 1px rgba(255,255,255,0.08), 0 24px 60px -15px rgba(0,0,0,0.8)",
        "champagne-glow": "0 0 40px -10px rgba(212, 175, 55, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
