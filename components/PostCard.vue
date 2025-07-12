<script setup lang="ts">
import type { IPost } from "~/types/composables/IFetchPost";

const { post } = defineProps<{ post: IPost }>();
</script>
<template>
  <article
    class="grid grid-cols-12 mx-auto max-w-5xl max-h-64 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
  >
    <div class="col-span-4 overflow-hidden rounded-l-lg h-full">
      <nuxt-link :to="`/blog/${post.slug}`" class="relative">
        <img
          class="object-cover rounded-l-lg h-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
          :src="post.ogImage"
          :alt="post.title"
        />
      </nuxt-link>
    </div>
    <div class="col-span-8 p-4 flex flex-col">
      <div>
        <nuxt-link :to="`/blog/${post.slug}`">
          <h5
            class="mb-2 text-xl line-clamp-2 font-bold tracking-tight text-gray-900"
          >
            {{ post.title }}
          </h5>
        </nuxt-link>
        <span class="font-normal text-xs">Mar 22, 2025 | 1 min read</span>
      </div>
      <div>
        <p
          class="mb-3 mt-2 font-normal line-clamp-3 text-gray-700 dark:text-gray-400"
        >
          {{ post.metadataDescription }}
        </p>
      </div>
      <footer class="mt-auto">
        <div>
          <Button :to="`/blog/${post.slug}`" size="sm" variant="secondary">
            Read blog
            <Icon size="1.1rem" name="tabler:arrow-right"></Icon>
          </Button>
        </div>
      </footer>
    </div>
  </article>
</template>
