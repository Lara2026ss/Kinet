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
        obsidian: '#08090B',
        ivory: '#F4F1EA',
        stone: {
          light: '#FAF8F4',
          DEFAULT: '#EAE5DB',
          dark: '#D5CFC3',
        },
        copper: {
          DEFAULT: '#C86D51',
          hover: '#E07D5F',
          dark: '#9B4E36',
          muted: 'rgba(200, 109, 81, 0.12)',
        },

        // Mapeo retrocompatible para componentes del sistema
        background: '#08090B',
        surface: {
          DEFAULT: '#0B0D12',
          base: '#0B0D12',
          elevated: '#11151E',
          secondary: '#161B26',
          obsidian: '#08090B',
          ivory: '#F4F1EA',
          stone: '#EAE5DB',
          alabaster: '#FAF8F4',
        },
        border: {
          DEFAULT: '#1D222D',
          subtle: '#131720',
          bright: '#2E3646',
          active: '#3A4258',
          stone: '#D5CFC3',
        },
        'text-primary': '#F4F2ED',
        'text-secondary': '#9BA2B0',
        'text-tertiary': '#666E7E',
        ink: {
          primary: '#090B0F',
          secondary: '#3B404C',
          tertiary: '#686F7D',
        },
        accent: {
          DEFAULT: '#C86D51',
          hover: '#E07D5F',
          dark: '#9B4E36',
          muted: 'rgba(200, 109, 81, 0.12)',
          border: 'rgba(200, 109, 81, 0.35)',
        },
        domain: {
          zenith: '#E58E3C',
          works: '#10B981',
          coldgas: '#38BDF8',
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
