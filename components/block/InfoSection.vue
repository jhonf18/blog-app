<script setup lang="ts">
// Section of the privacy and help pages, with the style of the about page
defineProps<{ id: string; title: string }>();
</script>

<template>
  <section
    :id="id"
    class="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 py-6 border-t border-gray-200"
  >
    <h2 class="text-lg font-bold">{{ title }}</h2>
    <div class="sm:col-span-3 min-w-0 space-y-3 leading-relaxed text-gray-700">
      <slot></slot>
    </div>
  </section>
</template>
