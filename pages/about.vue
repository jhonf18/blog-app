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
    <p class="mb-6 text-sm font-semibold uppercase text-secondary">
      {{ profile.name }} · {{ profile.headline }}
    </p>
    <p
      v-for="paragraph in profile.biography"
      :key="paragraph"
      class="mb-4 text-gray-700"
    >
      {{ paragraph }}
    </p>
    <ProfileLinks class="mt-8"></ProfileLinks>
  </main>
</template>
