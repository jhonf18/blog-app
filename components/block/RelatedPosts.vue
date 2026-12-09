<script setup lang="ts">
import type { IPostWithTotals } from "~/types/composables/IFetchPost";

const RELATED_POSTS = 3;

const props = defineProps<{ postId: string; tag: string }>();

const { getAllPosts } = useFetchPost();

const posts = ref<IPostWithTotals[]>([]);

// They are an extra: if they cannot be loaded, the section is not shown
onMounted(async () => {
  // One more is asked because the current post can be in the list
  const { posts: loaded } = await getAllPosts(
    { tag: props.tag, limit: RELATED_POSTS + 1 },
    true
  );

  posts.value = loaded.value
    .filter((post) => post.id !== props.postId)
    .slice(0, RELATED_POSTS);
});
</script>

<template>
  <section
    v-if="posts.length"
    class="max-w-screen-md mx-auto px-4 mt-10 sm:mt-16 container-post"
  >
    <h2 class="text-2xl font-bold mb-4">Related posts</h2>
    <ul class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <li v-for="post in posts" :key="post.id">
        <nuxt-link
          :to="`/blog/${post.slug}`"
          class="flex flex-col h-full overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300"
        >
          <img
            class="aspect-video w-full object-cover"
            :src="post.ogImage"
            :alt="post.title"
            loading="lazy"
          />
          <div class="flex flex-col flex-1 gap-2 p-3">
            <h5 class="text-sm font-bold line-clamp-3 text-gray-900">
              {{ post.title }}
            </h5>
            <span class="mt-auto text-xs text-gray-600">
              {{ post.readingTime }} min read
            </span>
          </div>
        </nuxt-link>
      </li>
    </ul>
  </section>
</template>
