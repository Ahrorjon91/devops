import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05071a",
        panel: "#0d1230",
        "panel-2": "#121a42",
        line: "#212a5c",
        indigo: {
          DEFAULT: "#1b2461",
          light: "#2a3480",
        },
        blue: {
          DEFAULT: "#3b5bff",
          soft: "#5b78ff",
        },
        cyan: {
          DEFAULT: "#00e5ff",
          dim: "#0a8fa6",
        },
        alert: "#ff3b5c",
        ink: "#eaf0ff",
        muted: "#8d97c7",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,229,255,0.15)",
        "glow-strong": "0 0 60px rgba(59,91,255,0.35)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
      animation: {
        scan: "scan 6s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
