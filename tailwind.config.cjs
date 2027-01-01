/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./index.html"],
  darkMode: "class",
  mode: "jit",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        obsidian: {
          950: "#06070B",
          900: "#08090E",
          850: "#0D0F18",
          800: "#121522",
          700: "#1A1E30",
          600: "#242A42",
        },
        primary: "#08090E",
        secondary: "#94A3B8",
        tertiary: "#0D0F18",
        emerald: {
          DEFAULT: "#10B981",
          light: "#34D399",
          glow: "#00E599",
          dark: "#059669",
        },
        accent: {
          emerald: "#10B981",
          violet: "#8B5CF6",
          blue: "#3B82F6",
        },
        "black-100": "#0D0F18",
        "black-200": "#06070B",
        "white-100": "#F1F5F9",
      },
      boxShadow: {
        card: "0 18px 42px -14px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
        "card-hover": "0 24px 50px -15px rgba(16, 185, 129, 0.16), 0 10px 30px -10px rgba(139, 92, 246, 0.12)",
        "emerald-sm": "0 0 18px rgba(16, 185, 129, 0.28)",
        "emerald-md": "0 0 32px rgba(16, 185, 129, 0.38)",
        "violet-sm": "0 0 18px rgba(139, 92, 246, 0.28)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.12) 0%, rgba(8, 9, 14, 0) 70%)",
        "grid-pattern": "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
