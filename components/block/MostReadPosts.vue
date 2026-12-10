<script setup lang="ts">
const MOST_READ_POSTS = 3;
// The API has no sorting, so the biggest page is asked and sorted here
const POSTS_TO_SORT = 100;

const { getAllPosts } = useFetchPost();

// If they cannot be loaded, the section is not shown
const { data: posts } = await useAsyncData("most-read-posts", async () => {
  const { posts: loaded } = await getAllPosts({ limit: POSTS_TO_SORT }, true);

  // The posts that nobody has read are not "most read"
  return loaded.value
    .filter((post) => post.totalViews > 0)
    .sort((a, b) => b.totalViews - a.totalViews)
    .slice(0, MOST_READ_POSTS);
});
</script>

<template>
  <section v-if="posts?.length" class="max-w-screen-md mx-auto px-4 mb-12 sm:mb-20">
    <h2 class="mb-4">Most read</h2>
    <ul class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <li v-for="post in posts" :key="post.id">
        <PostMiniCard :post="post">
          {{ post.totalViews }} {{ post.totalViews === 1 ? "view" : "views" }}
        </PostMiniCard>
      </li>
    </ul>
  </section>
</template>
