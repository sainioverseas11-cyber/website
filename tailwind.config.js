/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#102c46',
        paper: '#fbfaf6',
        sand: '#f1eadb',
        line: '#ded9ce',
        muted: '#68716e',
        teal: '#16736f',
        accent: '#e9a91c',
        'accent-light': '#f3ca62',
        error: '#b34534',
      },
    },
  },
  plugins: [],
};
