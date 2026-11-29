/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        styly: {
          pink: '#FF4F76',
          orange: '#FF8438',
          dark: '#0D0B0C',
          surface: '#161214',
          cream: '#FAFAFA',
          blush: '#FFF5F7',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Syne"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
