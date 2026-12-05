/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FCF9F5',
          dark: '#F4EAE0',
        },
        wood: {
          DEFAULT: '#2C1A0E',
          deep: '#1F1209',
          soft: '#6B5647',
        },
        sage: {
          DEFAULT: '#6B3F1D',
          dark: '#4F2C12',
          light: '#F3E7DA',
        },
        caramel: {
          DEFAULT: '#EBD6C0',
          light: '#F6ECE1',
        },
        price: {
          DEFAULT: '#B8651B',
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
