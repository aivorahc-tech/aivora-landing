import type { Config } from 'tailwindcss'

// AIVORA Brand Guidelines 2026 — same tokens as the product (frontend-dark),
// trimmed to what a marketing page actually uses.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0060FF', // logo / marketing blue
          mid: '#5B96F5',
          strong: '#175FCC',
          deep: '#0D3C82',
        },
        accent: {
          DEFAULT: '#2E7DFA', // in-product action accent (dark)
          hover: '#5B96F5',
          ai: '#17BFA0', // AI accent (dark)
        },
        ink: {
          900: '#070B13', // deepest section band
          800: '#0B1220', // page background
          700: '#131C29',
          600: '#1B2431', // panel
          500: '#222E3E', // hairline / divider
          400: '#2A3648', // border
        },
        mist: {
          100: '#F5F7FA', // primary text
          300: '#B7C0CE',
          500: '#8C96A6', // secondary text
          700: '#5A6474',
        },
        signal: {
          warn: '#C97A1E',
          ok: '#2E9E5B',
          risk: '#D14343',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Display scale for the marketing page — tighter tracking than body copy.
        display: ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.04', letterSpacing: '-0.03em' }],
        headline: ['clamp(2rem, 3.6vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        title: ['clamp(1.35rem, 2vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        shell: '76rem',
      },
      boxShadow: {
        panel: '0 24px 64px -24px rgba(0,0,0,0.75)',
        glow: '0 0 32px rgba(46,125,250,0.28)',
        'glow-ai': '0 0 32px rgba(23,191,160,0.25)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 42s linear infinite',
        'marquee-slow': 'marquee 68s linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(0.2,0.6,0.3,1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
