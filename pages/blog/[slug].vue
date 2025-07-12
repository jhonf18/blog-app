<script setup lang="ts">
const route = useRoute();
const { getPostBySlug } = useFetchPost();

const { post } = await getPostBySlug(
  route.params.slug as string,
  {
    server: true,
  },
  true
);

console.log(post);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post Not Found",
  });
}
</script>
<template>
  <div class="max-w-screen-md mx-auto my-10 mt-16 container-post" v-if="post">
    <EditorView v-model="post.content"></EditorView>
  </div>
</template>
