<script setup lang="ts">
defineProps<{ tags: string[] }>();
</script>

<template>
  <ul v-if="tags.length" class="flex flex-wrap gap-2">
    <li v-for="tag in tags" :key="tag">
      <nuxt-link
        :to="toBlogLocation({ tag })"
        :title="`See the posts about ${tag}`"
        class="inline-block px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
      >
        {{ tag }}
      </nuxt-link>
    </li>
  </ul>
</template>
