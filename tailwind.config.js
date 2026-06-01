/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper:  '#F8F5F0',
        pearl:  '#FFFDFB',
        ink:    '#111111',
        stone:  '#6B6560',
        bronze: {
          DEFAULT: '#B88A44',
          light:   '#D4A862',
          pale:    '#F0E4CC',
          subtle:  '#FAF4EC',
        },
        wine: {
          DEFAULT: '#8B1E1E',
          dark:    '#5C1010',
          light:   '#B84444',
          pale:    '#F5EAEA',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.18em',
        wide:  '0.30em',
      },
    },
  },
  plugins: [],
}
