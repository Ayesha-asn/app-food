/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff3ec',
          100: '#ffe4d3',
          200: '#ffc5a5',
          300: '#ff9d6d',
          400: '#ff662b',
          500: '#fe4505',
          600: '#ef2d00',
          700: '#c61d02',
          800: '#9d180a',
          900: '#7e170d',
          950: '#440804',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
