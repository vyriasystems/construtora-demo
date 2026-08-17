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
        ink: {
          DEFAULT: "#0B0B0C",
          deep: "#070708",
          raised: "#141416",
          line: "#2A2A2E",
        },
        bone: {
          DEFAULT: "#F4F0E8",
          dim: "#E8E2D6",
          mute: "#C9C2B4",
        },
        bronze: {
          DEFAULT: "#C4A46A",
          bright: "#DCC08A",
          dim: "#8F7344",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.34em",
        kicker: "0.28em",
      },
      backgroundImage: {
        "veil-video":
          "linear-gradient(180deg, rgba(11,11,12,0.62) 0%, rgba(11,11,12,0.22) 36%, rgba(11,11,12,0.28) 64%, rgba(11,11,12,0.78) 100%)",
        "veil-warm":
          "radial-gradient(ellipse at 50% 18%, rgba(196,164,106,0.18) 0%, transparent 52%)",
      },
      boxShadow: {
        lift: "0 18px 40px -28px rgba(0,0,0,0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
