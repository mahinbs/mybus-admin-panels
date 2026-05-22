import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#9333EA',
          light: '#C084FC',
          dark: '#7E22CE',
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
        },
        secondary: {
          DEFAULT: '#5C5C6F',
          light: '#8B8B9E',
          dark: '#3F3F4E',
          50: '#F4F4F6',
          100: '#E8E8EC',
          200: '#D1D1D9',
          300: '#B0B0BC',
          400: '#8B8B9E',
          500: '#5C5C6F',
          600: '#4B4B5E',
          700: '#3F3F4E',
          800: '#2E2E3A',
          900: '#1C1C24',
        },
        accent: {
          DEFAULT: '#C084FC',
          muted: '#F3E5F5',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F1F1',
          dark: '#111111',
        },
        ink: {
          DEFAULT: '#1C1C1C',
          muted: '#9CA3AF',
          inverse: '#FFFFFF',
        },
        success: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
        },
        warning: {
          DEFAULT: '#D97706',
          light: '#FEF3C7',
        },
        danger: {
          DEFAULT: '#DC2626',
          light: '#FEE2E2',
        },
        chart: {
          line: '#16A34A',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 4px 24px -4px rgb(147 51 234 / 0.12)',
        soft: '0 2px 12px -2px rgb(0 0 0 / 0.08)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #C084FC 0%, #9333EA 50%, #7E22CE 100%)',
        'page-gradient': 'linear-gradient(180deg, #FAF5FF 0%, #F1F1F1 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config
