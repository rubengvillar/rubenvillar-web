/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", "selector"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@rubenvillar/design-system-astro/**/*.{js,ts,jsx,tsx}",
    "./node_modules/lucide-react/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Jost", "sans-serif"],
        serif: ["EB Garamond", "serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
      },
    },
  },
  plugins: [],
}
