/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand: deep purple with an ochre accent (rebrand, Nov 2026)
        brand: { DEFAULT: '#5b21b6', bright: '#7c3aed', deep: '#4c1d95', tint: '#ede9fe' },
        ink: '#2e1065',
        paper: '#ffffff',
        canvas: '#f7f5fb',
        muted: '#6b6480',
        ochre: '#e3a22b',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
