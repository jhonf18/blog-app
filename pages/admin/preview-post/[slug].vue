<script setup lang="ts">
const itemsBreadcrumb = reactive([
  { name: "Home", to: "/" },
  { name: "Manage posts", to: "/admin/manage-posts" },
  { name: "Preview", current: true, to: "/" },
]);

const route = useRoute();
const { $api } = useNuxtApp();
const { post, error } = await $api.postGetModule.getPostBySlug(
  {},
  route.params.slug as string
);
</script>
<template>
  <div class="px-5">
    <Breadcrumb :items="itemsBreadcrumb"></Breadcrumb>
  </div>
  <div class="max-w-screen-md mx-auto my-5 container-post" v-if="post">
    <EditorView v-model="post.content"></EditorView>
  </div>
</template>
