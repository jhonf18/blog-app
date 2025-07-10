const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default defineNuxtRouteMiddleware(async (to) => {
  const { orgRole } = useAuth();

  if (
    (!orgRole.value || orgRole.value !== "org:admin") &&
    isProtectedRoute(to)
  ) {
    return navigateTo("/");
  }
});
