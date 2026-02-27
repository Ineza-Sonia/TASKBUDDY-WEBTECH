/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#5994ff',
          500: '#3470ff',
          600: '#1a4df5',
          900: '#182d8e',
        },
        surface: {
          600: '#252a3d',
          700: '#1e2130',
          800: '#16181f',
          900: '#0f1117',
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}