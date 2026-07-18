/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#2563eb',
      },
      fontFamily: {
        sans: ['Switzer', 'sans-serif'],
        display: ['Khand', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
