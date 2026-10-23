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
        /* sunset orange, from the window light in the illustrations */
        accent: {
          50:  '#fff6ee',
          100: '#ffe9d6',
          200: '#ffcfa8',
          300: '#ffad6f',
          400: '#f8924d',
          500: '#ef7f3a',
          600: '#d96a2a',
          700: '#b55422',
          800: '#8f4320',
          900: '#73381d',
          950: '#3e1a0c',
        },
        /* night-sky neutrals for the app interior */
        zinc: {
          950: '#0b0e1f',
          900: '#121633',
          800: '#1c2147',
          700: '#2a3060',
          600: '#464c7b',
          500: '#7e83a7',
          400: '#a7abc7',
          300: '#d0d2e2',
          200: '#e5e6ef',
          100: '#f3f1ec',
          50:  '#faf9f6',
        },
        bone: '#f3f1ec',
        paper: '#f3f1ec',
        ink: '#151a24',
        night: '#1b2160',
        violet: '#4a3b8c',
        pool: '#3cc2d3',
        leaf: '#1f4d3a',
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.08)',
      },
      boxShadow: {
        glow: '0 0 25px rgba(239,127,58,0.30)',
        'glow-lg': '0 0 60px rgba(239,127,58,0.35)',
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
