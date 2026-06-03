/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./scr/**/*.{js,jsx,ts,tsx}', './index.js'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: '#0D0D0D',
        surface: 'rgba(255,255,255,0.08)',
        'surface-2': 'rgba(255,255,255,0.14)',
        accent: '#6C63FF',
        'accent-dim': '#4F46E5',
        muted: '#9C9C9C',
        genre: {
          bg: '#1E1B4B',
          text: '#A5B4FC',
        },
      },
      fontFamily: {
        'mulish-regular': ['Mulish-Regular'],
        'mulish-semibold': ['Mulish-SemiBold'],
        'merriweather-bold': ['Merriweather-Bold'],
      },
    },
  },
  plugins: [],
};
