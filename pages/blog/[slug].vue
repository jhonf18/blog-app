<script setup lang="ts">
const route = useRoute();
const { getPostBySlug } = useFetchPost();

const { post } = await getPostBySlug(
  route.params.slug as string,
  {
    server: true,
  },
  true,
);

console.log(post);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post Not Found",
  });
}

const defaultDataCommentInput = {
  title: "",
  slug: "",
  ogImage: "",
  metadataDescription: "",
  content: "",
  tagsText: "",
  visible: false,
};

let commentInput = reactive(defaultDataCommentInput);
</script>
<template>
  <main class="max-w-screen-md mx-auto my-10 mt-16 container-post" v-if="post">
    <EditorView v-model="post.content"></EditorView>
    <div>
      <h3 class="font-bold mb-4">Comments</h3>
    </div>
  </main>

  <aside>
    <div class="max-w-screen-md mx-auto my-10 mt-16 container-post">
      <h2 class="text-2xl font-bold mb-4">Comments</h2>
    </div>
  </aside>
  <aside>
    <div class="max-w-screen-md mx-auto my-10 mt-16 container-post">
      <h2 class="text-2xl font-bold mb-4">Leave a Comment</h2>
      <Editor
        :all-controls="false"
        v-model="commentInput.content"
        placeholder="Write your comment here..."
      ></Editor>
    </div>
  </aside>
</template>
