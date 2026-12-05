/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFF8ED',
          dark: '#F6EBD8',
        },
        wood: {
          DEFAULT: '#805638',
          deep: '#5C3C26',
          soft: '#B58B64',
        },
        sage: {
          DEFAULT: '#89966A',
          dark: '#6E7B52',
          light: '#E9EFE0',
        },
        caramel: {
          DEFAULT: '#E8CDA8',
          light: '#F3E3CA',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(128, 86, 56, 0.12)',
        card: '0 4px 20px -6px rgba(128, 86, 56, 0.10)',
      },
    },
  },
  plugins: [],
};
