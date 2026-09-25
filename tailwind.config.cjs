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
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.7)",
        "card-hover": "0 20px 40px -15px rgba(0, 229, 153, 0.12)",
        "emerald-sm": "0 0 15px rgba(16, 185, 129, 0.25)",
        "emerald-md": "0 0 30px rgba(16, 185, 129, 0.35)",
        "violet-sm": "0 0 15px rgba(139, 92, 246, 0.25)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.08) 0%, rgba(8, 9, 14, 0) 70%)",
        "grid-pattern": "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
