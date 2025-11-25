import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}", "./content/**/*.{md,mdx}"],
  theme: {
    extend: {
      colors: {
        terminal: {
          background: "#050810",
          neon: "#00ff9f",
          accent: "#00bcd4",
          muted: "#0d1624",
          text: "#e0fff7"
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 255, 159, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
