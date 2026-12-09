import type { IPostWithTotals } from "~/types/composables/IFetchPost";

// Public posts of the sitemap, the static pages are added by the module
export default defineSitemapEventHandler(async () => {
  const { public: config } = useRuntimeConfig();

  const response = await $fetch<{ result: { data: IPostWithTotals[] } }>(
    "/posts/get-all-public",
    { baseURL: config.apiBaseUrl as string }
  );

  return response.result.data.map((post) => ({
    loc: `/blog/${post.slug}`,
    lastmod: post.updatedAt ?? post.createdAt,
  }));
});
