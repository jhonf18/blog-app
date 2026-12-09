<script setup lang="ts">
const { getAllPosts } = useFetchPost();

const { error, posts } = await getAllPosts({ server: true }, true);
</script>

<template>
  <div class="max-w-screen-md mx-auto px-4 my-8 sm:my-16 mb-10 sm:mb-20">
    <h1 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">My Blog</h1>
    <p class="text-gray-600 mb-4 sm:mb-8">
      Welcome to my blog! Here you can find all my latest posts and articles.
      Feel free to explore and read through them.
    </p>
  </div>

  <main class="container grid grid-cols-1 gap-6 sm:gap-8 p-4 mb-8">
    <div v-if="error" class="mx-auto w-full max-w-screen-md">
      <Alert variant="danger">
        The posts could not be loaded. {{ error.message }}
      </Alert>
    </div>
    <PostCard v-for="post in posts" :key="post.id" :post="post"></PostCard>
  </main>
</template>
