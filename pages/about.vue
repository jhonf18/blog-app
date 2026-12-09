<script setup lang="ts">
import { profile } from "~/utils/content/profile";

useSeoMeta({
  title: "About",
  ogTitle: `About ${profile.name}`,
  description: profile.introduction,
  ogDescription: profile.introduction,
});
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <h1 class="text-2xl sm:text-3xl font-bold mb-2">About me</h1>
    <p class="mb-8 text-sm font-semibold uppercase text-secondary">
      {{ profile.name }} · {{ profile.headline }}
    </p>
    <section
      v-for="section in profile.biography"
      :key="section.title"
      class="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 py-6 border-t border-gray-200"
    >
      <h2 class="text-lg font-bold">{{ section.title }}</h2>
      <p class="sm:col-span-3 leading-relaxed text-justify hyphens-auto text-gray-700">
        {{ section.text }}
      </p>
    </section>
    <ProfileLinks class="pt-6 border-t border-gray-200"></ProfileLinks>
  </main>
</template>
