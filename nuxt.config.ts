// https://nuxt.com/docs/api/configuration/nuxt-config
const rawBaseURL = process.env.NUXT_APP_BASE_URL ?? '/'
const normalizedBaseURL = rawBaseURL === '/'
  ? '/'
  : `/${rawBaseURL.replace(/^\/+|\/+$/g, '')}/`

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  experimental: {
    viewTransition: true,
  },
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/main.css',
  ],
  app: {
    baseURL: normalizedBaseURL,
    head: {
      title: 'Juan Vasquez — Portafolio 2027',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Desarrollador de software fullstack — NestJS, Nuxt, AWS.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Juan Vasquez — Portafolio 2027' },
        { property: 'og:description', content: 'Desarrollador de software fullstack — NestJS, Nuxt, AWS.' },
        { property: 'og:image', content: '/og-image.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Juan Vasquez — Portafolio 2027' },
        { name: 'twitter:description', content: 'Desarrollador de software fullstack — NestJS, Nuxt, AWS.' },
        { name: 'twitter:image', content: '/og-image.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fira+Sans:wght@300;400;500;700;900&family=JetBrains+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap',
        },
      ],
    },
  },
})
