/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A90E2',
          dark: '#2B6CB0',
          darker: '#1A4D8F'
        },
        highlight: {
          bg: '#E3F2FD',
          text: '#062842'
        }
      }
    },
  },
  plugins: [],
};
