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
        <div class="flex flex-wrap items-center justify-between gap-3 py-5">
          <h2>Posts</h2>
          <form
            role="search"
            class="w-full sm:w-80"
            @submit.prevent="applySearch"
          >
            <Input
              :model-value="search"
              type="search"
              input-id="search-posts"
              label=""
              name="search"
              autocomplete="off"
              placeholder="Search by title, description or tag..."
              @update:model-value="onSearch"
            ></Input>
          </form>
        </div>
        <Alert v-if="data?.error" variant="danger">
          The posts could not be loaded. {{ data.error.message }}
        </Alert>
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
import type { IPostWithTotals } from "~/types/composables/IFetchPost";

const route = useRoute();
const router = useRouter();
const { getAllPosts, deletePost, setVisibility } = useFetchPost();

const urlSearch = computed(() => parsePostsQuery(route.query).search ?? "");
const { search, onSearch, applySearch } = useSearchInput(
  () => urlSearch.value,
  (text) => router.replace({ query: text ? { search: text } : {} })
);

const { data } = await useAsyncData(
  "admin-posts",
  async () => {
    const { posts, error } = await getAllPosts({
      search: urlSearch.value || undefined,
    });

    return { posts: posts.value, error };
  },
  { watch: [urlSearch] }
);

const posts = computed(() => data.value?.posts ?? []);

// Changes the list without asking for it again
const setPosts = (list: IPostWithTotals[]): void => {
  data.value = { error: null, ...data.value, posts: list };
};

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
    setPosts(posts.value.filter((post) => post.id !== postId));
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
    setPosts(
      posts.value.map((post) =>
        post.id === postId ? { ...post, visible } : post
      )
    );
  }

  toastRef.value?.show();
  processingRequest.value = false;
};
</script>
