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
          DEFAULT: "#D6A8D8",
          hover: "#E6C6E8",
          muted: "rgba(214, 168, 216, 0.14)",
        },
        surface: {
          DEFAULT: "#0C0B0E",
          card: "#141217",
          elevated: "#1C1920",
        },
        line: "#2A2630",
      },
    },
  },
  plugins: [],
};
