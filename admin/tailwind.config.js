/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#A86A3D',
        secondary: '#D8C3A5',
        background: '#F8F2EB',
        accent: '#C97B63',
        dark: '#3D2C22',
        gold: '#B8860B',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
