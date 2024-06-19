export default defineNuxtRouteMiddleware(async (to) => {
  // It's important to do this as early as possible
  const { status, data } = useAuth();

  if (status.value === "authenticated" && data.value?.editor) {
    return;
  } else {
    return navigateTo("/", { redirectCode: 301 });
  }
});
