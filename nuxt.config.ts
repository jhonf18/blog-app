import { authConfigProvider } from "./utils/config/authConfigProvider";
import { linkedExternalResources } from "./utils/config/linkedExternalResources";
import { metadata } from "./utils/metadata/metadata";
import metadataStatic from "./utils/metadata/metadataStatic";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.BASE_API_URL,
    },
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
    "nuxt-tiptap-editor",
    "@sidebase/nuxt-auth",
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
  auth: {
    baseURL: process.env.BASE_API_URL,
    provider: authConfigProvider as any,
    globalAppMiddleware: {
      isEnabled: true,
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
