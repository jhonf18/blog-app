<script setup lang="ts">
import type { IPostWithTotals } from "~/types/composables/IFetchPost";

// Small card of a post, used in the lists that go at the end of a page
defineProps<{ post: IPostWithTotals }>();
</script>

<template>
  <nuxt-link
    :to="`/blog/${post.slug}`"
    class="flex flex-col h-full overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300"
  >
    <img
      class="aspect-video w-full object-cover"
      :src="post.ogImage"
      :alt="post.title"
      loading="lazy"
    />
    <div class="flex flex-col flex-1 gap-2 p-3">
      <h5 class="text-sm font-bold line-clamp-3 text-gray-900">
        {{ post.title }}
      </h5>
      <span class="mt-auto text-xs text-gray-600">
        <slot>{{ post.readingTime }} min read</slot>
      </span>
    </div>
  </nuxt-link>
</template>
