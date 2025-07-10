<template>
  <div class="px-5">
    <h1 class="text-center mt-6">Manage Posts</h1>
    <p class="mt-5">
      <!-- TODO: Rewrite the following text -->
      In this page you can watch all your posts, delete and update [change
      text]. For create a new post go to
      <nuxt-link to="/admin/create-post" class="link">here</nuxt-link>
    </p>
    <main class="mt-6 px-4 mb-6">
      <div class="relative overflow-x-auto border sm:rounded-lg px-6 bg-white">
        <h2 class="py-5">Posts</h2>
        <ManagePostsTable
          :posts="posts"
          @delete-post="onDeletePost"
        ></ManagePostsTable>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: "editor-auth" });

const { getAllPosts } = useFetchPost();

let { error, posts } = await getAllPosts({ server: true }, true);

if (error) {
  posts = [];
}

const onDeletePost = (postId: string) => {
  console.log("Delete post with id:", postId);
  // posts = posts.filter((post) => post.id !== postId);
};
</script>
