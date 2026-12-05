/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFFFFF',
          dark: '#F7F5F2',
        },
        wood: {
          DEFAULT: '#5A3922',
          deep: '#3E2514',
          soft: '#947864',
        },
        sage: {
          DEFAULT: '#6B442A',
          dark: '#4D2F1C',
          light: '#F3EEE8',
        },
        caramel: {
          DEFAULT: '#E6DDD3',
          light: '#F6F3EF',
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
