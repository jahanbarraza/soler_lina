/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#d4af37', // tono dorado principal
          dark: '#b38e2c',
          light: '#f7e6a4',
        },
      },
    },
  },
  plugins: [],
};