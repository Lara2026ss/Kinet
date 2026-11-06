import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cuatro roles cromáticos esenciales
        obsidian: '#101820',
        ivory: '#E7E2D8',
        stone: {
          light: '#F4F1EA',
          DEFAULT: '#D7D1C6',
          dark: '#C6C0B5',
        },
        copper: {
          DEFAULT: '#2563EB',
          hover: '#3B82F6',
          dark: '#1D4ED8',
          muted: 'rgba(37, 99, 235, 0.12)',
        },

        // Mapeo retrocompatible para componentes del sistema
        background: '#101820',
        surface: {
          DEFAULT: '#151F27',
          base: '#151F27',
          elevated: '#1B2831',
          secondary: '#23333C',
          obsidian: '#101820',
          ivory: '#E7E2D8',
          stone: '#D7D1C6',
          alabaster: '#F4F1EA',
        },
        border: {
          DEFAULT: '#2C3B44',
          subtle: '#202C34',
          bright: '#3B4D56',
          active: '#53666E',
          stone: '#C6C0B5',
        },
        'text-primary': '#E7E2D8',
        'text-secondary': '#AEBCC0',
        'text-tertiary': '#819197',
        ink: {
          primary: '#101820',
          secondary: '#43535A',
          tertiary: '#697A80',
        },
        accent: {
          DEFAULT: '#4389B2',
          hover: '#62A7C7',
          dark: '#285D83',
          muted: 'rgba(67, 137, 178, 0.12)',
          border: 'rgba(67, 137, 178, 0.35)',
        },
        domain: {
          zenith: '#A8CBD7',
          works: '#79AF9A',
          coldgas: '#62A7C7',
        },
        mineral: {
          slate: '#8E9299',
          silver: '#C8CACD',
          graphite: '#1D222D',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-jakarta)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },
      transitionDuration: {
        tap: '160ms',
        panel: '240ms',
        layout: '340ms',
        follow: '120ms',
      },
      transitionTimingFunction: {
        tap: 'cubic-bezier(0.2, 0.9, 0.3, 1)',
        panel: 'cubic-bezier(0.16, 1, 0.3, 1)',
        layout: 'cubic-bezier(0.25, 1, 0.35, 1)',
        follow: 'cubic-bezier(0.1, 0.9, 0.2, 1)',
      },
      boxShadow: {
        'architectural': '0 1px 0 0 rgba(255, 255, 255, 0.07) inset, 0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'architectural-hover': '0 1px 0 0 rgba(255, 255, 255, 0.14) inset, 0 28px 56px -12px rgba(0, 0, 0, 0.85)',
        'editorial-light': '0 1px 0 0 rgba(255, 255, 255, 0.8) inset, 0 16px 36px -12px rgba(12, 15, 20, 0.08)',
        'editorial-light-hover': '0 1px 0 0 rgba(255, 255, 255, 1) inset, 0 24px 48px -12px rgba(12, 15, 20, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
