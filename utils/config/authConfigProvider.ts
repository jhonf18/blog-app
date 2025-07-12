// See https://sidebase.io/nuxt-auth/v0.6/configuration/nuxt-config for more information
export const authConfigProvider = {
  type: "local",
  endpoints: {
    signIn: { path: "/auth/login", method: "post" },
    signOut: { path: "/auth/logout", method: "post" },
    getSession: { path: "/auth/user", method: "get" },
  },
  pages: {
    login: "/auth/login",
  },
  token: {
    signInResponseTokenPointer: "/result/data/token",
    maxAgeInSeconds: 60 * 60 * 12,
  },
  sessionDataType: {
    id: "string",
    email: "string",
    name: "string",
    avatar: "string",
    editor: "boolean",
  },
};
