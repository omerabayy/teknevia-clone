// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true, typeCheck: false },
  // Atomic Design klasörleri: bileşenler önek olmadan (AButton, MSearchBar, OBoatCard) auto-import edilir
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Teknevia Klon – Tekne & Yat Kiralama',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Türkiye genelinde günlük ve konaklamalı tekne, yat ve gulet kiralama (ders projesi klonu).' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap' },
      ],
    },
  },
  routeRules: {
    // SSR
    '/': { ssr: true },
    '/boats/**': { ssr: true },
    '/tours/**': { ssr: true },
    '/search': { ssr: true },
    '/brands/**': { ssr: true },
    '/campaigns/**': { ssr: true },
    // SSG (prerender)
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/terms': { prerender: true },
    '/returns': { prerender: true },
    // CSR
    '/cart': { ssr: false },
    '/checkout/**': { ssr: false },
    '/account/**': { ssr: false },
    '/auth/**': { ssr: false },
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL || 'http://localhost:3001/api',
      firebaseApiKey: process.env.FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.FIREBASE_APP_ID || '',
    },
  },
  // API kapalıyken `nuxt generate` tarama sırasında oluşan 404'ler build'i düşürmesin
  nitro: { prerender: { failOnError: false } },
  devServer: { host: '0.0.0.0', port: 3000 },
  vite: { server: { allowedHosts: true } },
})
