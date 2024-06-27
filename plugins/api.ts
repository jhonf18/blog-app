// 3rd's
import { $fetch, type FetchOptions } from "ofetch";

// locals
import AuthModule from "~/repository/modules/auth";
import PostCreateModule from "~/repository/modules/postCreate";
import PostGetModule from "~/repository/modules/postGet";

interface IApiInstance {
  authentication: AuthModule;
  postCreateModule: PostCreateModule;
  postGetModule: PostGetModule;
}

export default defineNuxtPlugin(async (nuxtApp) => {
  const config = useRuntimeConfig();

  const token = useCookie("auth.token");

  const fetchOptions: FetchOptions = {
    baseURL: config.public.apiBaseUrl as string,
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
  };

  // Create a new instance of $fecther with custom option
  const apiFecther = $fetch.create(fetchOptions);

  // An object containing all repositories we need to expose
  const modules: IApiInstance = {
    // Authentication module
    authentication: new AuthModule(apiFecther),
    // Post modules
    postCreateModule: new PostCreateModule(apiFecther),
    postGetModule: new PostGetModule(apiFecther),
  };

  return {
    provide: {
      api: modules,
    },
  };
});
