/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#022c22', // Deep Emerald (Deep Forest)
          light: '#064e3b',   // Lighter Emerald
        },
        accent: {
          DEFAULT: '#fbbf24', // Amber-400
          dark: '#d97706',    // Amber-600
          glow: '#f59e0b',    // Amber-500
        },
        text: {
          main: '#f3f4f6',    // Gray-100
          muted: '#9ca3af',   // Gray-400
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80')",
      }
    },
  },
  plugins: [],
};
