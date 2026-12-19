import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './error.vue',
  ],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 50: '#eef3fb', 100: '#d6e2f5', 200: '#adc4ea', 300: '#7c9fd9', 400: '#4d77c4', 500: '#2d58a8', 600: '#1f4389', 700: '#18356d', 800: '#122852', 900: '#0b1b3a', 950: '#06112a' },
        sea: { 50: '#e8f8fd', 100: '#c5eefa', 200: '#8fdcf4', 300: '#4fc6ec', 400: '#1fb0e0', 500: '#0b93c4', 600: '#07759f', 700: '#085e80', 800: '#0b4d69', 900: '#0d4058' },
        sand: { 100: '#fbf6ec', 200: '#f4e8cc' },
      },
      height: { header: 'var(--header-height)' },
      boxShadow: { card: '0 2px 12px rgba(11, 27, 58, 0.08)', 'card-hover': '0 10px 30px rgba(11, 27, 58, 0.16)' },
    },
  },
  plugins: [],
} satisfies Config
