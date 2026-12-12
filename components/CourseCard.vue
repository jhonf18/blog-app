<script setup lang="ts">
import type { ICourse } from "~/types/content/IContent";

const props = defineProps<{ course: ICourse }>();

const subtitle = computed(() =>
  [props.course.institution, getCourseTerms(props.course).join(", ")]
    .filter(Boolean)
    .join(" · ")
);
const materialsCount = computed(() => countMaterials(props.course));
</script>

<template>
  <article
    class="flex flex-col h-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
  >
    <h3 class="font-bold text-gray-900">{{ course.title }}</h3>
    <p class="mb-2 text-xs font-semibold uppercase text-secondary">
      {{ subtitle }}
    </p>
    <p class="mb-3 text-gray-700">{{ course.description }}</p>
    <ul class="flex flex-wrap gap-2 mb-3">
      <li
        v-for="tag in course.tags"
        :key="tag"
        class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
      >
        {{ tag }}
      </li>
    </ul>
    <p v-if="materialsCount" class="mb-3 text-sm text-gray-500">
      {{ materialsCount }}
    </p>
    <nuxt-link
      :to="`/teaching/${course.slug}`"
      :aria-label="`See the materials of ${course.title} (${course.institution})`"
      class="link flex items-center mt-auto text-sm"
    >
      See materials
      <Icon size="1.1rem" name="tabler:arrow-right" class="ml-1"></Icon>
    </nuxt-link>
  </article>
</template>
