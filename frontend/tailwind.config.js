/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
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
        cormorant: ['"Cormorant Garamond"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 4px 20px rgba(61, 44, 34, 0.08)',
        'luxury-lg': '0 8px 40px rgba(61, 44, 34, 0.12)',
        gold: '0 4px 20px rgba(184, 134, 11, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
};
