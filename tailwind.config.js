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
          green: '#006837',       // Deep emerald green
          'green-light': '#008b47',
          'green-dark': '#004a25',
          orange: '#006837',      // Mapped to green for three-color constraint
          'orange-light': '#008b47',
          'orange-dark': '#004a25',
          red: '#dc2626',         // Reserved exclusively for Donate Now
          'red-light': '#ef4444',
          'red-dark': '#b91c1c',
          dark: '#1f2937',        // Charcoal dark
          light: '#f3f4f6',       // Off-white light background
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-hover': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
