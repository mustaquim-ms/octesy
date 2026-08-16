// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          orange: "#FF6B00",
          green: "#00D1FF", // Electric light blue/green
        },
        glass: "rgba(255, 255, 255, 0.4)",
      },
      animation: {
        "slow-drift": "drift 20s infinite linear",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(50px, 20px) scale(1.1)" },
          "100%": { transform: "translate(0, 0) scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
