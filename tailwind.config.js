
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#8B5CF6",
          blue: "#3B82F6",
          cyan: "#22D3EE",
        },
        surface: {
          base: "#09090B",
          card: "#18181B",
          border: "#27272A",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 35px rgba(139, 92, 246, 0.18)",
      },
    },
  },
  plugins: [],
};
