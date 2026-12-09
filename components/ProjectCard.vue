<script setup lang="ts">
import type { IProject } from "~/types/content/IContent";

defineProps<{ project: IProject }>();
</script>

<template>
  <article
    class="flex flex-col h-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
  >
    <h3 class="mb-2 font-bold text-gray-900">{{ project.title }}</h3>
    <p class="mb-3 text-gray-700">{{ project.description }}</p>
    <ul class="flex flex-wrap gap-2 mb-3">
      <li
        v-for="technology in project.technologies"
        :key="technology"
        class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
      >
        {{ technology }}
      </li>
    </ul>
    <div
      v-if="project.url || project.repositoryUrl"
      class="flex gap-4 mt-auto text-sm"
    >
      <a
        v-if="project.url"
        :href="project.url"
        target="_blank"
        rel="noopener noreferrer"
        class="link flex items-center"
      >
        <Icon size="1.1rem" name="tabler:external-link" class="mr-1"></Icon>
        Visit
      </a>
      <a
        v-if="project.repositoryUrl"
        :href="project.repositoryUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="link flex items-center"
      >
        <Icon size="1.1rem" name="tabler:code" class="mr-1"></Icon>
        Code
      </a>
    </div>
  </article>
</template>
