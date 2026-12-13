/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFFFFF',
          dark: '#FBF6EE',
        },
        wood: {
          DEFAULT: '#3E2412',
          deep: '#2A170A',
          soft: '#7D604B',
        },
        sage: {
          DEFAULT: '#6B4226',
          dark: '#502F19',
          light: '#F5ECDF',
        },
        caramel: {
          DEFAULT: '#EADCCB',
          light: '#FBF6EE',
        },
        price: {
          DEFAULT: '#9E5A25',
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
