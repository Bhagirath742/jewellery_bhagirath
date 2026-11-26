/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#111111',       // Obsidian Onyx
          primary: '#1A1A1A',    // Deep Luxury Charcoal
          accent: '#D4AF37',     // Imperial Rich Gold
          accentHover: '#B8972E',// Burnished Gold
          sand: '#F7F4EE',       // Light Warm Ivory / Alabaster
          cream: '#FCFAF6',      // Background Silk Canvas
          muted: '#767676',      // Refined Slate
          border: '#E8E3D9',     // Muted Champagne border
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Montserrat"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        luxury: '.15em',
      }
    },
  },
  plugins: [],
}
