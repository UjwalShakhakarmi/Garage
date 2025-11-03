/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx}",
    "./src/components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffcc00" /* yellow */,
        accent: "#163db8" /* blue */,
        bg: "#0a0a0a",
        surface: "#0f0f10",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
