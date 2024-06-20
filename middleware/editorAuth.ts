import { useNuxtApp } from "#imports";
import { callWithNuxt } from "#app/nuxt";
export default defineNuxtRouteMiddleware(async () => {
  // It's important to do this as early as possible
  const nuxtApp = useNuxtApp();
  const { status, data } = useAuth();
  // Return immediately if user is already authenticated
  if (status.value !== "authenticated" || (data.value && !data.value?.editor)) {
    return callWithNuxt(nuxtApp, navigateTo, ["/auth/login"]);
  }
});
