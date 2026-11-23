<script setup lang="ts">
import type { IPost } from "~/types/composables/IFetchPost";

const { post } = defineProps<{ post: IPost }>();

const requestUrl = useRequestURL();
const { getClapsByPost } = useFetchClap();

const postUrl = `${requestUrl.origin}/blog/${post.slug}`;
// The posts list does not include the claps, so they are loaded for each card
const totalClaps = ref(0);
const formattedDate = formatDate(post.updatedAt ?? post.createdAt);

onMounted(async () => {
  const { claps, error } = await getClapsByPost(post.id);
  if (error) return;

  totalClaps.value = claps.value.reduce((sum, clap) => sum + clap.totalClaps, 0);
});
</script>
<template>
  <article
    class="flex flex-col sm:grid sm:grid-cols-12 mx-auto w-full max-w-5xl sm:max-h-64 bg-white border border-gray-200 rounded-lg shadow-sm"
  >
    <div
      class="sm:col-span-4 overflow-hidden rounded-t-lg sm:rounded-tr-none sm:rounded-l-lg aspect-video sm:aspect-auto sm:h-full"
    >
      <nuxt-link :to="`/blog/${post.slug}`" class="relative block h-full">
        <img
          class="object-cover h-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
          :src="post.ogImage"
          :alt="post.title"
        />
      </nuxt-link>
    </div>
    <div class="sm:col-span-8 p-4 flex flex-col min-w-0">
      <div>
        <nuxt-link :to="`/blog/${post.slug}`">
          <h5
            class="mb-2 text-xl line-clamp-2 font-bold tracking-tight text-gray-900"
          >
            {{ post.title }}
          </h5>
        </nuxt-link>
        <div
          class="flex flex-wrap items-center gap-x-3 gap-y-1 font-normal text-xs text-gray-600"
        >
          <time v-if="formattedDate" :datetime="post.updatedAt ?? post.createdAt">
            {{ formattedDate }}
          </time>
          <span>1 min read</span>
          <span class="flex items-center">
            <Icon size="1rem" name="tabler:heart-check" class="mr-1"></Icon>
            {{ totalClaps }} {{ totalClaps === 1 ? "clap" : "claps" }}
          </span>
        </div>
      </div>
      <div>
        <p
          class="mb-3 mt-2 font-normal line-clamp-3 text-gray-700 dark:text-gray-400"
        >
          {{ post.metadataDescription }}
        </p>
      </div>
      <footer class="mt-auto flex items-center justify-between gap-2">
        <Button :to="`/blog/${post.slug}`" size="sm" variant="secondary">
          Read blog
          <Icon size="1.1rem" name="tabler:arrow-right"></Icon>
        </Button>
        <ShareButtons :url="postUrl" :title="post.title" compact></ShareButtons>
      </footer>
    </div>
  </article>
</template>
