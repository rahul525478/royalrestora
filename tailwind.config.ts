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
        brand: {
          dark: "#0b0f19",
          slate: "#111827",
          card: "#182032",
          cardHover: "#202a40",
          border: "rgba(99, 102, 241, 0.2)",
          azure: "#3b82f6",
          royal: "#2563eb",
          indigo: "#6366f1",
          violet: "#8b5cf6",
          rose: "#ec4899",
          pink: "#f43f5e",
          ivory: "#f8fafc",
          gold: "#f59e0b",
          goldLight: "#fef08a",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        bengali: ["var(--font-hind-siliguri)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-luxury": "linear-gradient(135deg, #1e1b4b 0%, #311b92 30%, #4a148c 60%, #880e4f 100%)",
        "gradient-gold": "linear-gradient(135deg, #bf953f 0%, #fcf6ba 25%, #b38728 50%, #fbf5b7 75%, #aa771c 100%)",
        "gradient-aura": "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
        "gradient-soft-glow": "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(236,72,153,0.08) 50%, transparent 70%)",
      },
      boxShadow: {
        luxury: "0 20px 50px -10px rgba(11, 15, 25, 0.7)",
        aura: "0 10px 30px -5px rgba(99, 102, 241, 0.3)",
        glow: "0 0 25px rgba(236, 72, 153, 0.25)",
      },
      backdropBlur: {
        glass: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
