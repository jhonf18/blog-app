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
          @set-visibility="onSetVisibilityPost"
        ></ManagePostsTable>
      </div>
    </main>
  </div>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>

<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";

definePageMeta({ middleware: "editor-auth" });

const { getAllPosts, deletePost, setVisibility } = useFetchPost();

const { error, posts } = await getAllPosts({ server: true });

if (error) {
  posts.value = [];
}

const toast = reactive({
  text: "",
  type: "warning",
});
const toastRef = ref<InstanceType<typeof Toast> | null>(null);
const processingRequest = ref(false);

// TODO: Add screen loader when the request is processing
const onDeletePost = async (postId: string) => {
  if (processingRequest.value) return;

  processingRequest.value = true;
  const { error: errorToDelete } = await deletePost(postId);

  if (errorToDelete) {
    toast.text = errorToDelete.message;
    toast.type = "error";
  } else {
    posts.value = posts.value.filter((post) => {
      return post.id !== postId;
    });
    toast.text = "Post deleted successfully";
    toast.type = "success";
  }

  toastRef.value?.show();
  processingRequest.value = false;
};

const onSetVisibilityPost = async (postId: string, visible: boolean) => {
  if (processingRequest.value) return;

  processingRequest.value = true;
  const { error } = await setVisibility(postId, visible);

  if (error) {
    toast.text = error.message;
    toast.type = "error";
  } else {
    toast.text = `Post visibility set to ${
      visible ? "public" : "private"
    } successfully`;
    toast.type = "success";
    posts.value = posts.value.map((post) => {
      if (post.id === postId) {
        return { ...post, visible };
      }
      return post;
    });
  }

  toastRef.value?.show();
  processingRequest.value = false;
};
</script>
