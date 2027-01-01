/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#10B981",
          hover: "#34D399",
          muted: "rgba(16, 185, 129, 0.12)",
        },
        surface: {
          DEFAULT: "#09090B",
          card: "#111114",
          elevated: "#18181B",
        },
        line: "#27272A",
      },
    },
  },
  plugins: [],
};
