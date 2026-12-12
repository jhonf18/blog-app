import { linkedResources } from "./utils/config/linkedResources";
import { THEME } from "./utils/config/theme";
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
      link: [...(linkedResources as any)],
    },
  },
  components: [{ path: "~/components", pathPrefix: false }],
  modules: [
    "@clerk/nuxt",
    "nuxt-tiptap-editor",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "nuxt-link-checker",
    "@nuxt/icon",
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
  clerk: {
    // Colors of the login and account windows. They have white text on this one
    appearance: { variables: { colorPrimary: THEME.secondary.DEFAULT } },
  },
  // The icons are served by the site, so the visitors are not asked to a third party
  icon: {
    mode: "svg",
    serverBundle: { collections: ["tabler"] },
    // The icons written in the components are included in the JavaScript
    clientBundle: { scan: true },
    fallbackToApi: false,
  },
  tiptap: {
    prefix: "Tiptap",
  },
  vite: {
    optimizeDeps: {
      // Vite pre-bundles these extensions with their own copy of ProseMirror, while the rest of
      // Tiptap uses the one of node_modules. With two copies the editor fails when it is created
      exclude: [
        "@tiptap/extension-code-block-lowlight",
        "@tiptap/extension-mathematics",
        "@tiptap/extension-placeholder",
        "@tiptap/extension-subscript",
        "@tiptap/extension-superscript",
        "@tiptap/extension-task-item",
        "@tiptap/extension-task-list",
        "@tiptap/extension-text-align",
        "@tiptap/extension-typography",
        "@tiptap/extension-underline",
      ],
    },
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
    // Applies to all the user agents
    disallow: metadata.settings.disallow,
    sitemap: `${process.env.BASE_APP_URL}/sitemap.xml`,
  },
  pinia: {
    storesDirs: ["./stores/**"],
  },
});
