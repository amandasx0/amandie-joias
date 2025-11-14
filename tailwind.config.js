/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f9f1e7",
          100: "#f5e2c8",
          200: "#e8bb7d",
          400: "#d79142",
          600: "#b36e1f",
          800: "#7a4c15",
        },
        font: {
          primary: "#2e251f",
          secondary: "#7e7067",
        },
        background: {
          primary: "#ece7df",
          secondary: "#FAF9F7",
          dark: "#2E2621"
        },
        hover: {
          bege: "#EEEBE5",
        }
      },
      fontFamily: {
        playfair: ["var(--font-playfair-display)", "serif"],
        roboto: ["var(--font-roboto)", "serif"]
      },
    },
  },
  plugins: [],
}