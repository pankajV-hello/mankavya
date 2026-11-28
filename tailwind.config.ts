import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory:     { DEFAULT: '#F8F4ED', dark: '#F0EBE0' },
        parchment: { DEFAULT: '#F0EBE2', border: '#DDD4C5' },
        charcoal:  { DEFAULT: '#1A1247', light: '#2E2466' },
        burgundy:  { DEFAULT: '#C5973C', light: '#D4A83E', dark: '#A67C2A' },
        terra:     { DEFAULT: '#9A8D7B', light: '#B0A495', muted: '#7A6E60' },
        muted:     { DEFAULT: '#9A8D7B', light: '#B0A495' },
        ink:       { DEFAULT: '#1A1247' },
        gold:      { DEFAULT: '#C5973C', light: '#D4A83E', dark: '#A67C2A' },
        night:     { DEFAULT: '#0D0A28' },
        dust:      { DEFAULT: '#9A8D7B' },
      },
      fontFamily: {
        display:    ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif:      ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sc:         ['"Cormorant SC"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:       ['"Jost"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', '"Cormorant Garamond"', 'serif'],
      },
      fontSize: {
        'poem-sm': ['1rem',    { lineHeight: '2.2' }],
        'poem-base': ['1.125rem', { lineHeight: '2.4' }],
        'poem-lg': ['1.25rem',  { lineHeight: '2.6' }],
      },
      backgroundImage: {
        'paper': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      typography: (theme: (arg: string) => string) => ({
        poem: {
          css: {
            '--tw-prose-body': theme('colors.charcoal.DEFAULT'),
            '--tw-prose-headings': theme('colors.charcoal.DEFAULT'),
            fontFamily: theme('fontFamily.serif').join(', '),
            lineHeight: '2.4',
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
