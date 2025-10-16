// Nuxt 4 configuration
import { defineNuxtConfig } from 'nuxt/config'
// Prozess-Env Typen stehen in types/env.d.ts zur Verfügung.

export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt'
  ],
  css: [
    '~/assets/css/main.css'
  ],
  typescript: {
    strict: true,
    typeCheck: true
  },
  runtimeConfig: {
    storageMode: process.env.KITCHEN_STORAGE_MODE || 'sqlite',
    storageDbPath: process.env.KITCHEN_STORAGE_DB_PATH || ''
  },
  compatibilityDate: '2025-10-16'
})
