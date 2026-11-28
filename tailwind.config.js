/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory:     { DEFAULT: '#FDFAF4', dark: '#F5EFE0' },
        parchment: { DEFAULT: '#F7F2E8', border: '#E5DDD0' },
        charcoal:  { DEFAULT: '#1C1917', light: '#3D3733' },
        burgundy:  { DEFAULT: '#7C2D35', light: '#A34552', dark: '#5C1F26' },
        terra:     { DEFAULT: '#C17D52', light: '#D4956E', muted: '#9E6240' },
        muted:     { DEFAULT: '#6B6560', light: '#9A948F' },
        ink:       { DEFAULT: '#2D2520' },
      },
      fontFamily: {
        display:    ['"Playfair Display"', 'Georgia', 'serif'],
        serif:      ['"Lora"', 'Georgia', 'serif'],
        sans:       ['"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', '"Lora"', 'serif'],
      },
      fontSize: {
        'poem-sm':   ['1rem',    { lineHeight: '2.2' }],
        'poem-base': ['1.125rem', { lineHeight: '2.4' }],
        'poem-lg':   ['1.25rem',  { lineHeight: '2.6' }],
      },
      animation: {
        'fade-in':  'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
