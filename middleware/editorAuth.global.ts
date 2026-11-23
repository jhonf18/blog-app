const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default defineNuxtRouteMiddleware((to) => {
  if (!isProtectedRoute(to)) return;

  const { isLoaded, orgRole } = useAuth();

  if (import.meta.client && !isLoaded.value) return;

  if (!orgRole.value || orgRole.value !== "org:admin") {
    return navigateTo("/");
  }
});