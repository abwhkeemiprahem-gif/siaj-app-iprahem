/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ...colors,
        'cyber-blue': '#00a3ff',
        'deep-navy': '#000B18',
        'glow-green': '#00FF88',
        'alert-red': '#FF0033',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'scan': 'scan 2s linear infinite',
        'fadeIn': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0, 163, 255, 0.5), 0 0 40px rgba(0, 163, 255, 0.2)',
      },
      backgroundImage: {
        'tech-gradient': 'radial-gradient(circle, rgba(0,163,255,0.15) 0%, rgba(0,11,24,1) 70%)',
        'grid-pattern': "linear-gradient(to right, rgba(0, 163, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 163, 255, 0.1) 1px, transparent 1px)",
        'scanlines': "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAGCAYAAADxfVy+AAAAEklEQVQImWNgYGBgYHB3f88AABH4AjE34MnsAAAAAElFTkSuQmCC')",
      },
      backgroundSize: {
        'grid-size': '40px 40px',
      },
      fontFamily: {
        arabic: ['Tajawal', 'sans-serif'],
        english: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
