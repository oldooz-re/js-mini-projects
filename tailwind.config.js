/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  "./index.html",
  "./js/**/*.{js,ts}"
],
  darkMode: 'class', // برای فعال کردن دارک مود با کلاس
  theme: {
    extend: {
      colors: {
        'theme-pink': '#ffe4e6',
        'theme-blue': '#e0f2fe',
        'theme-green': '#d1fae5',
      }
    },
  },
  plugins: [],
}