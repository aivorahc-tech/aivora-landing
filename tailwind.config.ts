import type { Config } from 'tailwindcss'

// AIVORA Brand Guidelines 2026 — same tokens as the product (frontend-dark),
// trimmed to what a marketing page actually uses.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light surfaces. `paper` runs white -> faint blue tint, so alternating
        // section bands read as depth without ever leaving white.
        paper: {
          DEFAULT: '#FFFFFF',
          50: '#FAFBFC',
          100: '#F3F7FD',
          200: '#E9F0FA',
        },
        line: {
          DEFAULT: '#E4EBF4',
          strong: '#CFDCEC',
        },
        // Text, darkest to lightest.
        ink: {
          900: '#0B1220',
          700: '#33415A',
          500: '#5F6B7A',
          400: '#8A96A7',
        },
        brand: {
          DEFAULT: '#0060FF', // logo / marketing blue
          tint: '#EAF2FE',
          mid: '#5B96F5',
          strong: '#175FCC',
          deep: '#0D3C82',
        },
        accent: {
          DEFAULT: '#175FCC', // action accent for light surfaces
          hover: '#0060FF',
          ai: '#0F9C82', // AI accent for light surfaces
        },
        signal: {
          warn: '#B26A15',
          ok: '#238049',
          risk: '#C0342F',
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
        panel: '0 18px 48px -20px rgba(11,18,32,0.16)',
        lift: '0 2px 6px -1px rgba(11,18,32,0.06), 0 12px 32px -12px rgba(11,18,32,0.12)',
        glow: '0 6px 20px -6px rgba(23,95,204,0.45)',
        'glow-ai': '0 6px 20px -6px rgba(15,156,130,0.35)',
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
