import { productDocumentRoutes, productSlugs, serviceSlugs, siteConfig } from './app/data/site'

const configuredBaseURL = process.env.NUXT_APP_BASE_URL?.trim()
const baseURL = !configuredBaseURL || configuredBaseURL === '/'
  ? '/'
  : configuredBaseURL.endsWith('/')
    ? configuredBaseURL
    : `${configuredBaseURL}/`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    baseURL,
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      titleTemplate: `%s · ${siteConfig.companyName}`,
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap'
        }
      ],
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          name: 'description',
          content: siteConfig.metaDescription
        },
        {
          name: 'theme-color',
          content: siteConfig.colors.primary
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      qvaPurchaseUrl: process.env.NUXT_PUBLIC_QVA_PURCHASE_URL || 'https://polar.sh/herbdesigngroup'
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/contact', ...serviceSlugs, ...productSlugs, ...productDocumentRoutes]
    }
  },
  routeRules: {
    '/**': { prerender: true },
    '/products/q-virtual-amp': { prerender: false },
    '/q-virtual-amp/**': { prerender: false }
  }
})
