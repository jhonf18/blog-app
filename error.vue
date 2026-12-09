<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error.statusCode === 404);
const title = computed(() =>
  isNotFound.value ? "Page not found" : "Something went wrong"
);

useSeoMeta({ title, robots: "noindex" });

const goHome = () => clearError({ redirect: "/" });
</script>

<template>
  <NuxtLayout>
    <main class="max-w-screen-md mx-auto px-4 py-16 sm:py-32 text-center">
      <p class="text-6xl sm:text-8xl font-bold text-secondary">
        {{ error.statusCode }}
      </p>
      <h1 class="mt-4">{{ title }}</h1>
      <p class="mt-4 mb-8 text-gray-600">
        {{
          isNotFound
            ? "The page you are looking for does not exist or was moved."
            : "The page could not be loaded. Please try again in a moment."
        }}
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <Button variant="primary" @click="goHome">Go to home</Button>
        <Button to="/blog" variant="outline">Read the blog</Button>
      </div>
    </main>
  </NuxtLayout>
</template>
