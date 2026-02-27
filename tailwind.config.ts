import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#0a0a0b",
          900: "#111113",
          800: "#1a1a1f",
          700: "#2a2a33"
        },
        neon: {
          400: "#6ee7ff",
          500: "#40c9ff"
        },
        accent: {
          400: "#7c5cff",
          500: "#5b3dff"
        }
      },
      boxShadow: {
        soft: "0 12px 30px -20px rgba(0,0,0,0.6)",
        glow: "0 0 30px rgba(64,201,255,0.25)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(1200px 600px at 10% 0%, rgba(64,201,255,0.15), transparent 60%), radial-gradient(900px 600px at 80% 10%, rgba(124,92,255,0.12), transparent 65%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
