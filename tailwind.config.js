/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: '#111113',
      surface: '#18181B',
      line: '#27272A',
      ink: '#F4F4F5',
      muted: '#A1A1AA',
      accent: '#EA580C',
    },
    borderRadius: {
      none: '0px',
      DEFAULT: '4px',
    },
    boxShadow: {
      none: 'none',
    },
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        heading: '-0.03em',
      },
    },
  },
  plugins: [],
};
