/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#5b5fef',
          600: '#4f46e5',
          700: '#4338ca',
        },
        teal: {
          50: '#f0fdfa',
          500: '#14b8a6',
          600: '#0d9488',
        },
        purple: {
          500: '#a855f7',
          600: '#9333ea',
        },
        red: {
          500: '#ef4444',
          600: '#dc2626',
        },
        background: {
          primary: '#f5f7fa',
          secondary: '#e8ecf2',
        }
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 12px 0 rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
