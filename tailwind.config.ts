import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Instrument Serif', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#FFD700',
          dark: '#a88920',
        },
        crimson: {
          50:  '#fff1f1',
          100: '#ffdede',
          200: '#ffc2c2',
          300: '#ff9696',
          400: '#f85c5c',
          500: '#DC2626',
          600: '#c01b1b',
          700: '#9E0B0F',
          800: '#6d0a0d',
          900: '#450608',
          950: '#230304',
        },
        /* Warm near-black surfaces */
        zinc: {
          950: '#050505',
          900: '#0d0b0b',
          800: '#1a1616',
          700: '#2b2525',
          600: '#4d4545',
          500: '#857b79',
          400: '#a89f9b',
          300: '#d6cfcb',
          200: '#e9e3df',
          100: '#f4efea',
          50:  '#faf7f4',
        },
        bone: '#f4efea',
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.08)',
      },
      boxShadow: {
        glow: '0 0 25px rgba(220,38,38,0.30)',
        'glow-lg': '0 0 60px rgba(220,38,38,0.35)',
        'glow-gold': '0 0 30px rgba(212,175,55,0.25)',
      },
      animation: {
        'orbit-slow': 'orbit 20s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'pulse-crimson': 'pulseCrimson 3s ease-in-out infinite',
        'ember': 'ember 9s ease-in-out infinite',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'rotateY(0deg) translateZ(320px)' },
          '100%': { transform: 'rotateY(360deg) translateZ(320px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,175,55,0)' },
          '50%': { boxShadow: '0 0 0 6px rgba(212,175,55,0.15)' },
        },
        pulseCrimson: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        ember: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.5' },
          '50%': { transform: 'translate3d(2%,-3%,0) scale(1.08)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
