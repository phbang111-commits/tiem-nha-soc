/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFF7EB',
          dark: '#F7E7D0',
        },
        wood: {
          DEFAULT: '#4A2912',
          deep: '#331A0A',
          soft: '#8C6244',
        },
        sage: {
          DEFAULT: '#D97724',
          dark: '#B85D14',
          light: '#FDEBD6',
        },
        caramel: {
          DEFAULT: '#F0CFA8',
          light: '#FDF0DF',
        },
        price: {
          DEFAULT: '#D46A17',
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
