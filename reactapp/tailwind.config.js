/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-purple': '#7c5cc4',
        'brand-cyan': '#4dd0e1',
      }
    },
  },
  plugins: [],
}