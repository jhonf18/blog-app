<script setup lang="ts">
const route = useRoute();
const { getPostBySlug } = useFetchPost();

let { post } = await getPostBySlug(route.params.slug as string, {
  server: true,
});

const itemsBreadcrumb = reactive([
  { name: "Home", to: "/" },
  { name: "Manage posts", to: "/admin/manage-posts" },
  { name: `${post.value?.title}`, current: true, to: "/" },
]);
</script>
<template>
  <div class="px-5">
    <Breadcrumb :items="itemsBreadcrumb"></Breadcrumb>
  </div>
  <div class="max-w-screen-md mx-auto my-5 container-post" v-if="post">
    <EditorView v-model="post.content"></EditorView>
  </div>
</template>
