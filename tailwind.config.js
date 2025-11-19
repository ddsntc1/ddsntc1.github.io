/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: '#4D7CFE',
        'brand-light': '#3A66E8',
      },
    },
  },
  plugins: [],
};
