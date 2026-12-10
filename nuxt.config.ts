import { linkedExternalResources } from "./utils/config/linkedExternalResources";
import { metadata } from "./utils/metadata/metadata";
import metadataStatic from "./utils/metadata/metadataStatic";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-10",
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.BASE_API_URL,
      clerkPublishableKey: process.env.NUXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
      // Shows the "Most read" section in the home. Nuxt reads NUXT_PUBLIC_SHOW_MOST_READ
      showMostRead: false,
    },
    clerkSecretKey: process.env.NUXT_CLERK_SECRET_KEY,
  },
  app: {
    head: {
      htmlAttrs: {
        lang: metadata.settings.lang,
      },
      meta: [...metadataStatic()],
      link: [...(linkedExternalResources as any)],
    },
  },
  components: [{ path: "~/components", pathPrefix: false }],
  modules: [
    "@clerk/nuxt",
    "nuxt-tiptap-editor",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "nuxt-link-checker",
    "nuxt-icon",
    "nuxt-svgo",
    "@pinia/nuxt",
  ],
  css: [
    "~/assets/css/main.css",
    "~/assets/css/button.css",
    "~/assets/css/editor.css",
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  tiptap: {
    prefix: "Tiptap",
  },
  site: {
    url: process.env.BASE_APP_URL,
    name: metadata.tags.title,
    trailingSlash: true,
  },
  sitemap: {
    // The posts are not static pages, so they are asked to the API
    sources: ["/api/__sitemap__/urls"],
    exclude: ["/admin/**"],
  },
  robots: {
    rules: {
      UserAgent: "*",
      Disallow: metadata.settings.disallow,
      Sitemap: `${process.env.BASE_APP_URL}/sitemap.xml`,
    },
  },
  pinia: {
    storesDirs: ["./stores/**"],
  },
});
