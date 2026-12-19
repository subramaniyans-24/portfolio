/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B1120",
          secondary: "#111C30",
        },
        card: "#162238",
        accent: {
          DEFAULT: "#2563EB",
          cyan: "#22D3EE",
        },
        text: {
          main: "#F8FAFC",
          secondary: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(0,0,0,0.45)",
        glow: "0 0 40px -10px rgba(37,99,235,0.35)",
      },
    },
  },
  plugins: [],
};
