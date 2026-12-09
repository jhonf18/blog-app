<script setup lang="ts">
import { projects } from "~/utils/content/projects";

const description = "The projects I have worked on.";

useSeoMeta({
  title: "Projects",
  ogTitle: "Projects",
  description,
  ogDescription: description,
});
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <h1 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Projects</h1>
    <p class="text-gray-600 mb-6 sm:mb-8">{{ description }}</p>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <li v-for="project in projects" :key="project.title">
        <ProjectCard :project="project"></ProjectCard>
      </li>
    </ul>
  </main>
</template>
