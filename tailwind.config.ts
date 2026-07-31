import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0B0A08",
        surface: "#15130F",
        "surface-2": "#1D1A14",
        line: "#2C271D",
        gold: {
          DEFAULT: "#C6A15B",
          soft: "#D9C08C",
          deep: "#8A6B32",
        },
        amber: {
          DEFAULT: "#D98E33",
          bright: "#F0A94E",
        },
        parchment: "#F3EEE1",
        muted: "#A79C89",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Work Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
        "radial-glow": "radial-gradient(60% 60% at 50% 0%, rgba(198,161,91,0.14) 0%, rgba(11,10,8,0) 70%)",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(198,161,91,0.25), 0 8px 40px -8px rgba(198,161,91,0.25)",
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
