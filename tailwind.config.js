/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1424',
          light: '#132038',
          deep: '#070E1A',
        },
        slate: {
          surface: '#1E293B',
          muted: '#94A3B8',
          light: '#F1F5F9',
        },
        accent: {
          DEFAULT: '#F97316',
          hover: '#EA580C',
          soft: '#FFF7ED',
        },
      },
      fontFamily: {
        heading: ['Sora', 'Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'arch-grid':
          'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
        'arch-grid-light':
          'linear-gradient(to right, rgba(11,20,36,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,20,36,0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
    },
  },
  plugins: [],
};
