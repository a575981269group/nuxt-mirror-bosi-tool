// Nuxt 3 rebuild of https://www.bosi-tool.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "China OEM Hand & Power Tools Manufacturer - BOSI Tools Since 2003",
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { class: "counter-scroll"},
      link: [
    { rel: 'stylesheet', href: '/bosi-tool/assets/0001-bootstrap.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0010-swiper.min.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0003-styles.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0004-animate.min.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0005-font-awesome.min.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0002-language.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0006-videobanner.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0012-online.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/0011-privacy.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/inline-1.css' },
    { rel: 'stylesheet', href: '/bosi-tool/assets/fonts-extra.css' },
      ],
    },
  },
})
