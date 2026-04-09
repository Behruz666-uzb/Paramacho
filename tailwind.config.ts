import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        background: "#000000",
        foreground: "#FFFFFF",
        primary: {
          DEFAULT: "#F5E400",
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#0A0A0A",
          foreground: "#F5E400",
        },
        accent: {
          DEFAULT: "#FFF44F",
          foreground: "#000000",
        },
        muted: {
          DEFAULT: "#D1D5DB",
          foreground: "#000000",
        },
        border: "#F5E400",
        card: "#0A0A0A",
        ring: "#F5E400",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      fontFamily: {
        body: ["var(--font-manrope)"],
        display: ["var(--font-bebas)"],
      },
      backgroundImage: {
        "brand-glow":
          "radial-gradient(circle at top, rgba(245, 228, 0, 0.2), transparent 40%), linear-gradient(135deg, rgba(5, 5, 5, 1), rgba(17, 17, 17, 0.8))",
      },
      boxShadow: {
        warm: "0 20px 60px -25px rgba(245, 228, 0, 0.3)",
        "yellow-glow": "0 0 30px rgba(245, 228, 0, 0.4)",
      },
      keyframes: {
        steam: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.45" },
          "50%": { transform: "translateY(-14px)", opacity: "0.85" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(245, 228, 0, 0.2)" },
          "50%": { boxShadow: "0 0 30px rgba(245, 228, 0, 0.4)" },
        },
      },
      animation: {
        steam: "steam 4s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        glow: "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
