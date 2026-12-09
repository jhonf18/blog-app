<script setup lang="ts">
const route = useRoute();
const requestUrl = useRequestURL();
const { getPostBySlug } = useFetchPost();

const { post } = await getPostBySlug(
  route.params.slug as string,
  {
    server: true,
  },
  true,
);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post Not Found",
  });
}

const breadcrumbItems = [
  { name: "Home", to: "/" },
  { name: "Blog", to: "/blog" },
  { name: post.value.title, to: `/blog/${post.value.slug}`, current: true },
];

const postUrl =`${requestUrl.origin}/blog/${post.value.slug}`;
// Shared by the post info (top) and the clap button (bottom)
const totalClaps = ref(0);
const hasClapped = ref(false);
</script>
<template>
  <main class="max-w-screen-md mx-auto px-4 my-6 sm:my-10 mt-8 sm:mt-16 container-post" v-if="post">
    <Breadcrumb :items="breadcrumbItems" class="mb-8"></Breadcrumb>
    <PostInfo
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
      <ul v-if="post.tags?.length" class="flex flex-wrap gap-2 mb-6">
        <li
          v-for="tag in post.tags"
          :key="tag"
          class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
        >
          {{ tag }}
        </li>
      </ul>

      <div class="flex flex-wrap items-center justify-between gap-4">
        <ClapButton
          :post-id="post.id"
          v-model:total="totalClaps"
          v-model:clapped="hasClapped"
        ></ClapButton>
        <div class="flex items-center gap-3">
          <span class="text-sm text-gray-600">Share</span>
          <ShareButtons :url="postUrl" :title="post.title"></ShareButtons>
        </div>
      </div>
    </div>
  </section>

  <CommentSection v-if="post" :post-id="post.id"></CommentSection>
</template>
