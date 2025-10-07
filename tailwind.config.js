const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  darkMode: 'class',  // ye hona chaiye dark mode toggle ke liye
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Alan Sans', ...defaultTheme.fontFamily.sans],
        serif: ['Roboto Slab', ...defaultTheme.fontFamily.serif],
        mono: ['SUSE Mono', ...defaultTheme.fontFamily.mono],
        dosis: ['Dosis', 'sans-serif'],
        display: ['Signika Negative', 'sans-serif'],
      },
      colors: {
        'primary-bg-light': '#ffffff',
        'primary-bg-dark': '#18181b',
        'primary-text-light': '#18181b',
        'primary-text-dark': '#f3f4f6',
      },
    },
  },
  plugins: [],
};
