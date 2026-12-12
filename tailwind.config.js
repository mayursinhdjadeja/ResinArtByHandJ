/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#F7F3E9',
        warm: '#FFFEFA',
        dusty: '#D9A6A0',
        coral: '#E9A18D',
        pistachio: '#D8E5BE',
        seaglass: '#B8D5D0',
        butter: '#F2D98B',
        lilac: '#D9B9CF',
        champagne: '#E8CDAA',
        cocoa: '#71594E',
        taupe: '#96847A',
        ink: '#3D2F29',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}