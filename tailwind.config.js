/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--c-base) / <alpha-value>)',
        panel: 'rgb(var(--c-panel) / <alpha-value>)',
        footer: 'rgb(var(--c-footer) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        brass: 'rgb(var(--c-brass) / <alpha-value>)',
        burgundy: {
          DEFAULT: '#9E1F1E',
          hover: '#B82927',
          dark: '#7A1615',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'burgundy-glow': '0 0 32px rgba(158, 31, 30, 0.35)',
        'dish': '0 28px 60px -12px rgba(0,0,0,0.92), 0 12px 24px -8px rgba(0,0,0,0.75)',
      },
    },
  },
  plugins: [],
}
