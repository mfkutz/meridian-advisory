/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: {
          300: '#F0D080',
          400: '#E5C068',
          500: '#D4A853',
          600: '#B8900F',
        },
        surface: {
          50:  '#1E1E20',
          100: '#161618',
          200: '#111113',
          900: '#0E0E10',
        },
      },
    },
  },
  plugins: [],
}
