import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        // Trust-forward navy + energetic amber (the "book now" accent)
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd3ff',
          300: '#8eb6ff',
          400: '#598eff',
          500: '#3366f2',
          600: '#1f47d6',
          700: '#1a37ac',
          800: '#1b3189',
          900: '#1c2d6d',
          950: '#131d43',
        },
        accent: {
          50: '#fffaeb',
          100: '#fff1c6',
          200: '#ffe088',
          300: '#ffc94a',
          400: '#ffb120',
          500: '#f98d07',
          600: '#dd6802',
          700: '#b74806',
          800: '#94380c',
          900: '#7a2f0d',
        },
        ink: {
          DEFAULT: '#0f172a',
          muted: '#475569',
          light: '#64748b',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.04), 0 8px 24px -12px rgba(15,23,42,.16)',
        lift: '0 2px 4px rgba(15,23,42,.04), 0 18px 40px -18px rgba(15,23,42,.28)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
