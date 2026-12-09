export default defineNuxtConfig({
  extends: [
    './modules/_core',
    './modules/inbox',
    './modules/project',
    './modules/task',
    './modules/doc',
    // @cwdev/pkg-nuxt-app-ui: the dashboard frame (layout, sidebar, palette, page chrome) and its confirm dialog.
    // Only these sub-layers: split and data are not used here.
    '@cwdev/pkg-nuxt-app-ui/modules/_core/nuxt.config.ts',
    '@cwdev/pkg-nuxt-app-ui/modules/dialogs/nuxt.config.ts',
  ],
  modules: ['@nuxt/ui', '@nuxtjs/mdc'],
  // @nuxt/a11y: axe-core hints in the browser console and a Nuxt DevTools tab, dev server only (it is a
  // devDependency, so a production build must not load it). The enforced check is `pnpm test:a11y` (tests/a11y/).
  $development: {
    modules: ['@nuxt/a11y'],
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-01-15',
  devtools: { enabled: true },
  devServer: {
    port: 3333,
    // `mdpm start` sets MDPM_HOST from the base URL's hostname, so a machine without /etc/hosts access
    // can use `http://localhost:3333`. Plain `pnpm dev` keeps the default.
    host: process.env.MDPM_HOST || 'mdpm.local',
  },
  future: { compatibilityVersion: 4 },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s | .mdpm',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
    },
  },
  nitro: {
    experimental: {
      tasks: true,
    },
    // Always registered: whether the hourly reset does anything is decided at runtime by MDPM_DEMO
    // (server/utils/demo.ts). A build-time condition here is what baked the reset into local builds.
    scheduledTasks: {
      '0 * * * *': ['reset'],
    },
  },
  vite: {
    server: {
      // The HMR websocket binds the same host as the dev server (see devServer.host above).
      ws: {
        host: process.env.MDPM_HOST || 'mdpm.local',
      },
    },
    optimizeDeps: {
      include: [
        // Discovered late otherwise, which makes Vite reload the page on first visit.
        'vue-draggable-plus',
      ],
    },
  }
})
