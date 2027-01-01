/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./index.html"],
  mode: "jit",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        porcelain: {
          50: "#FFFDFD",
          100: "#FDF8FA",
          200: "#FAF1F5",
        },
        primary: "#FFFDFD",
        secondary: "#475569",
        tertiary: "#FFFFFF",
        ink: {
          900: "#0F172A",
          700: "#334155",
          500: "#64748B",
        },
        blossom: {
          50: "#FDF2F8",
          100: "#FCE7F3",
          200: "#FBCFE8",
          500: "#EC4899",
          600: "#DB2777",
          700: "#BE185D",
        },
        emerald: {
          DEFAULT: "#059669",
          light: "#10B981",
          glow: "#34D399",
          dark: "#047857",
        },
        "black-100": "#FFFFFF",
        "black-200": "#F8FAFC",
        "white-100": "#0F172A",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(219, 39, 119, 0.08), 0 4px 12px -4px rgba(15, 23, 42, 0.04)",
        "card-hover": "0 20px 40px -15px rgba(219, 39, 119, 0.14), 0 8px 20px -6px rgba(5, 150, 105, 0.08)",
        "emerald-sm": "0 8px 20px -6px rgba(5, 150, 105, 0.25)",
        "pink-sm": "0 8px 20px -6px rgba(219, 39, 119, 0.25)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "radial-gradient(circle at 50% 0%, rgba(236, 72, 153, 0.08) 0%, rgba(255, 253, 253, 0) 70%)",
        "grid-pattern": "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
