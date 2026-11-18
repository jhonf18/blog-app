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
    },
    clerkSecretKey: process.env.NUXT_CLERK_SECRET_KEY,
  },
  app: {
    head: {
      title: metadata.tags.title,
      titleTemplate: metadata.tags.titleTemplate,
      htmlAttrs: {
        lang: metadata.settings.lang,
      },
      meta: [...metadataStatic(), ...metadataStatic()],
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
  pinia: {
    storesDirs: ["./stores/**"],
  },
});
