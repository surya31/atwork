import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          DEFAULT: "#5B6DFF",
          soft: "#EEF0FF",
          vivid: "#3A4BFF"
        }
      },
      backgroundImage: {
        "gradient-soft": "linear-gradient(135deg, #EEF0FF 0%, #F6F9FF 45%, #FFF5F6 100%)"
      },
      boxShadow: {
        card: "0 20px 45px -24px rgba(91, 109, 255, 0.45)"
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(0px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: [animate]
};

export default config;
