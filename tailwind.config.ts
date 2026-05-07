import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'jnf-orange': '#ff6700',
        'jnf-black': '#000000',
        'jnf-white': '#FFFFFF',
        'cafe-primary': '#5D4432',
        'cafe-secondary': '#E9E3DD',
        'cafe-surface': '#F9F7F5',
        'cafe-text': '#3E2B1E',
        'semantic-success': '#16A34A',
        'semantic-warning': '#D97706',
        'semantic-danger': '#DC2626',
      },
      fontFamily: {
        display: ['var(--font-limelight)', 'Georgia', 'serif'],
        sans: ['var(--font-poppins)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(93, 68, 50, 0.08), 0 4px 8px rgba(93, 68, 50, 0.04)',
        elevated: '0 4px 12px rgba(93, 68, 50, 0.12)',
        modal: '0 8px 32px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
