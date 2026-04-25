/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        display: ['"Bebas Neue"', 'cursive'],
      },
      colors: {
        bg: {
          DEFAULT: 'var(--bg)',
          2: 'var(--bg2)',
          3: 'var(--bg3)',
          4: 'var(--bg4)',
          5: 'var(--bg5)',
        },
        border: {
          DEFAULT: 'var(--border)',
          2: 'var(--border2)',
        },
        accent: {
          DEFAULT: '#f5a623',
          dark: '#c27d0e',
        },
        brand: {
          green: '#2ecc71',
          'green-dark': '#1a7a42',
          red: '#e74c3c',
          blue: '#3b9eff',
        },
        txt: {
          DEFAULT: 'var(--txt)',
          2: 'var(--txt2)',
          3: 'var(--txt3)',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease',
        'slide-in': 'slideIn 0.25s ease',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-8px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
