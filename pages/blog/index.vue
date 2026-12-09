<script setup lang="ts">
const SEARCH_DELAY_MS = 300;

const route = useRoute();
const router = useRouter();
const { getAllPosts } = useFetchPost();

// The URL keeps the state of the list, so it works with SSR, the back button and shared links
const filters = computed(() => parsePostsQuery(route.query));
const hasFilters = computed(
  () =>
    !!filters.value.search || !!filters.value.tag || filters.value.page! > 1
);

const { data, status } = await useAsyncData(
  "blog-posts",
  async () => {
    const { posts, pagination, error } = await getAllPosts(
      { ...filters.value, limit: POSTS_PER_PAGE },
      true
    );

    return { posts: posts.value, pagination: pagination.value, error };
  },
  {
    watch: [
      () => filters.value.search,
      () => filters.value.tag,
      () => filters.value.page,
    ],
  }
);

const search = ref(filters.value.search ?? "");
// Last text written in the URL by the input
let appliedSearch = search.value.trim();
let searchTimer: ReturnType<typeof setTimeout> | undefined;

const applySearch = (): void => {
  clearTimeout(searchTimer);

  const text = search.value.trim();
  if (text === (filters.value.search ?? "")) return;

  appliedSearch = text;
  // A new search starts in the first page. Replace avoids one history entry per word
  router.replace(toBlogLocation({ search: text, tag: filters.value.tag }));
};

const onSearch = (value: string): void => {
  search.value = value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(applySearch, SEARCH_DELAY_MS);
};

// Updates the input when the URL changes by other means (back button or links)
watch(
  () => filters.value.search ?? "",
  (value) => {
    if (value === appliedSearch) return;

    clearTimeout(searchTimer);
    appliedSearch = value;
    search.value = value;
  }
);

// Vue Router does not scroll when only the query changes
watch([() => filters.value.tag, () => filters.value.page], () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// A pending search must not take the user back to the list
onBeforeRouteLeave(() => clearTimeout(searchTimer));
onBeforeUnmount(() => clearTimeout(searchTimer));
</script>

<template>
  <div class="max-w-screen-md mx-auto px-4 my-8 sm:my-16 mb-8 sm:mb-12">
    <h1 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">My Blog</h1>
    <p class="text-gray-600 mb-4 sm:mb-8">
      Welcome to my blog! Here you can find all my latest posts and articles.
      Feel free to explore and read through them.
    </p>

    <form role="search" @submit.prevent="applySearch">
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

    <div
      v-if="hasFilters"
      class="flex flex-wrap items-center justify-between gap-3 mt-4"
    >
      <span
        v-if="filters.tag"
        class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
      >
        Tag: <span class="font-semibold">{{ filters.tag }}</span>
      </span>
      <nuxt-link to="/blog" class="link text-sm ml-auto">
        Clear filters
      </nuxt-link>
    </div>
  </div>

  <main
    class="container mx-auto grid grid-cols-1 gap-6 sm:gap-8 p-4 mb-8 transition-opacity"
    :class="{ 'opacity-60': status === 'pending' }"
    :aria-busy="status === 'pending'"
  >
    <div v-if="data?.error" class="mx-auto w-full max-w-screen-md">
      <Alert variant="danger">
        The posts could not be loaded. {{ data.error.message }}
      </Alert>
    </div>
    <p
      v-else-if="status !== 'pending' && !data?.posts.length"
      class="text-center text-gray-600"
    >
      No posts found.
    </p>
    <PostCard v-for="post in data?.posts" :key="post.id" :post="post"></PostCard>

    <Pagination
      v-if="data?.pagination && data.pagination.totalPages > 1"
      :page="data.pagination.page"
      :total-pages="data.pagination.totalPages"
      :to-page="(page: number) => toBlogLocation({ ...filters, page })"
    ></Pagination>
  </main>
</template>
