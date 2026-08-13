/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1B2D',
        navy: '#13233D',
        paper: '#FFFFFF',
        mist: '#F5F7F9',
        border: '#E2E6EC',
        subtle: '#5B6572',
        accent: '#0E7C86',
        accentSoft: '#E4F2F1',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1180px',
      },
    },
  },
  plugins: [],
}
