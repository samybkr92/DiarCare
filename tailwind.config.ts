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
        sans: ['var(--font-archivo)', 'Archivo', 'system-ui', 'sans-serif'],
        display: ['var(--font-archivo)', 'Archivo', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#FFD700',
          dark: '#a88920',
        },
        /* neutral warm stone: the one accent on black */
        accent: {
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#b8b2ac',
          500: '#a8a29e',
          600: '#78716c',
          700: '#57534e',
          800: '#44403c',
          900: '#292524',
          950: '#1c1917',
        },
        /* true black and neutral greys for every dark surface */
        zinc: {
          950: '#000000',
          900: '#0e0e0e',
          800: '#1a1a1a',
          700: '#2a2a2a',
          600: '#454545',
          500: '#7a7a7a',
          400: '#a3a3a3',
          300: '#d4d4d4',
          200: '#e5e5e5',
          100: '#f4f4f4',
          50:  '#fafafa',
        },
        bone: '#f3f1ec',
        paper: '#f3f1ec',
        ink: '#0b0b0b',
        night: '#0b0b0b',
        violet: '#3a3a3a',
        pool: '#3cc2d3',
        leaf: '#1f4d3a',
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.08)',
      },
      boxShadow: {
        glow: '0 0 24px rgba(255,255,255,0.10)',
        'glow-lg': '0 0 48px rgba(255,255,255,0.14)',
        'glow-gold': '0 0 30px rgba(212,175,55,0.25)',
      },
      animation: {
        'orbit-slow': 'orbit 20s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'pulse-crimson': 'pulseCrimson 3s ease-in-out infinite',
        'ember': 'ember 9s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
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
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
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
