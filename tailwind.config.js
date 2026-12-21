/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: {
          green: {
            light: '#C8E6C9',
            DEFAULT: '#A5D6A7',
            dark: '#81C784',
            deeper: '#66BB6A',
          },
          yellow: {
            light: '#FFF9C4',
            DEFAULT: '#FFF59D',
            dark: '#FFF176',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};