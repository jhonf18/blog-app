<script setup lang="ts">
import { articleJsonLd } from "~/utils/metadata/articleJsonLd";

const route = useRoute();
const requestUrl = useRequestURL();
const { getPostBySlug } = useFetchPost();

const slug = route.params.slug as string;

// The post loaded by the server is sent with the page, so the browser does not ask for it again
const { data } = await useAsyncData(`post-${slug}`, async () => {
  const { post, error } = await getPostBySlug(slug, {}, true);

  return { post: post.value, statusCode: error?.statusCode };
});
const post = computed(() => data.value?.post);

if (!post.value) {
  // Fatal, so the error page is also shown when navigating in the browser
  throw createError({
    statusCode: data.value?.statusCode ?? 404,
    statusMessage: "Post Not Found",
    fatal: true,
  });
}

const breadcrumbItems = [
  { name: "Home", to: "/" },
  { name: "Blog", to: "/blog" },
  { name: post.value.title, to: `/blog/${post.value.slug}`, current: true },
];

const postUrl =`${requestUrl.origin}/blog/${post.value.slug}`;

// Address of the post for the search engines, with the same format of the sitemap
const siteUrl = (useSiteConfig().url || requestUrl.origin).replace(/\/$/, "");
const canonicalUrl = `${siteUrl}/blog/${post.value.slug}/`;

useSeoMeta({
  title: post.value.title,
  description: post.value.metadataDescription,
  ogTitle: post.value.title,
  ogDescription: post.value.metadataDescription,
  ogImage: post.value.ogImage,
  ogImageAlt: post.value.title,
  ogUrl: canonicalUrl,
  ogType: "article",
  articlePublishedTime: post.value.createdAt,
  articleModifiedTime: post.value.updatedAt ?? post.value.createdAt,
  twitterCard: "summary_large_image",
  twitterTitle: post.value.title,
  twitterDescription: post.value.metadataDescription,
  twitterImage: post.value.ogImage,
});
useHead({
  link: [{ rel: "canonical", href: canonicalUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: articleJsonLd(post.value, canonicalUrl),
    },
  ],
});
// Shared by the post info (top) and the clap button (bottom)
const totalClaps = ref(0);
const hasClapped = ref(false);

// Element measured by the reading progress bar
const postElement = shallowRef<HTMLElement | null>(null);

// The views are only counted in the browser
const { counters, countView } = usePostCounters(post.value.id);
onMounted(countView);
</script>
<template>
  <ReadingProgress v-if="post" :target="postElement"></ReadingProgress>
  <main
    ref="postElement"
    class="max-w-screen-md mx-auto px-4 my-6 sm:my-10 mt-8 sm:mt-16 container-post"
    v-if="post"
  >
    <Breadcrumb :items="breadcrumbItems" class="mb-8"></Breadcrumb>
    <PostInfo
      :post-id="post.id"
      :total-views="counters?.totalViews"
      :total-shares="counters?.totalShares"
      :updated-at="post.updatedAt"
      :reading-time="post.readingTime"
      :total-claps="totalClaps"
      :has-clapped="hasClapped"
      :url="postUrl"
      :title="post.title"
    ></PostInfo>
    <EditorView v-model="post.content"></EditorView>
  </main>

  <section
    v-if="post"
    class="max-w-screen-md mx-auto px-4 mt-10 sm:mt-16 container-post"
  >
    <div class="border-t border-gray-200 pt-8">
      <PostTags :tags="post.tags ?? []" class="mb-6"></PostTags>

      <div class="flex flex-wrap items-center justify-between gap-4">
        <ClapButton
          :post-id="post.id"
          v-model:total="totalClaps"
          v-model:clapped="hasClapped"
        ></ClapButton>
        <div class="flex items-center gap-3">
          <span class="text-sm text-gray-600">Share</span>
          <ShareButtons
            :post-id="post.id"
            :url="postUrl"
            :title="post.title"
          ></ShareButtons>
        </div>
      </div>
    </div>
  </section>

  <RelatedPosts
    v-if="post && post.tags?.length"
    :post-id="post.id"
    :tag="post.tags[0]"
  ></RelatedPosts>

  <CommentSection v-if="post" :post-id="post.id"></CommentSection>
</template>
