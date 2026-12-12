<script setup lang="ts">
import type { ICourseMaterial } from "~/types/content/IContent";

defineProps<{ materials: ICourseMaterial[] }>();

// For example "2025-1 · Mar 5, 2025"
const whenWasGiven = ({ term, date }: ICourseMaterial): string =>
  [term, formatDate(date)].filter(Boolean).join(" · ");
</script>

<template>
  <ul class="divide-y divide-gray-200 bg-white border border-gray-200 rounded-lg">
    <li
      v-for="material in materials"
      :key="material.url"
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 p-4"
    >
      <div>
        <h3 class="text-base font-bold text-gray-900">{{ material.title }}</h3>
        <p class="text-xs text-gray-500">{{ whenWasGiven(material) }}</p>
        <p v-if="material.description" class="mt-1 text-sm text-gray-700">
          {{ material.description }}
        </p>
      </div>
      <div class="flex shrink-0 gap-4 text-sm">
        <a
          :href="material.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open ${material.title} (${material.term})`"
          class="link flex items-center"
        >
          <Icon size="1.1rem" name="tabler:file-type-pdf" class="mr-1"></Icon>
          Open
        </a>
        <a
          v-if="material.solutionUrl"
          :href="material.solutionUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Solution of ${material.title} (${material.term})`"
          class="link flex items-center"
        >
          <Icon size="1.1rem" name="tabler:checklist" class="mr-1"></Icon>
          Solution
        </a>
      </div>
    </li>
  </ul>
</template>
