export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2024-10-27',
  telemetry: false,
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt'
  ],
  googleFonts: {
    families: {
      Inter: [400, 500, 600],
      'Noto Serif': [600]
    }
  },
  css: ['~/assets/css/main.css'],
  tailwindcss: {
    configPath: './tailwind.config.js'
  },
  app: {
    head: {
      title: 'Annoncé - Объявления',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Платформа для размещения объявлений' }
      ]
    }
  },
  srcDir: 'src/',
  dir: {
    pages: 'src/pages',
    layouts: 'src/layouts',
    components: 'src/components',
    composables: 'src/composables',
    utils: 'src/utils',
    middleware: 'src/middleware',
    plugins: 'src/plugins',
    assets: 'src/assets',
    public: 'src/public'
  }
})