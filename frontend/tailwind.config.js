/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F0EADA',
        surface: '#FCF4EE',
        'surface-2': '#FFFAF5',
        line: '#E7DCCB',
        ink: '#302424',
        body: '#433333',
        muted: '#8A7C6F',
        accent: '#B79E7E',
        'accent-strong': '#8A6A3F',
        'accent-soft': '#EFE2D0',
        success: '#4F7A4A',
        'success-soft': '#E7F0E2',
        danger: '#B25544',
        'danger-soft': '#F7E4DF',
        warning: '#A2752C',
        'warning-soft': '#F6EAD2',
      },
      fontFamily: {
        display: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(48, 36, 36, 0.04), 0 8px 24px -18px rgba(48, 36, 36, 0.35)',
        lift: '0 18px 40px -24px rgba(48, 36, 36, 0.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
