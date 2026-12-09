<script setup lang="ts">
import { profile } from "~/utils/content/profile";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <!-- A normal link, the CV is a file and not a page of the app -->
    <a
      v-if="profile.cvUrl"
      :href="profile.cvUrl"
      target="_blank"
      rel="noopener"
      class="button button-secondary button-md inline-flex items-center"
    >
      <Icon size="1.1rem" name="tabler:file-cv" class="mr-1"></Icon>
      View CV
    </a>
    <a
      v-for="link in profile.links"
      :key="link.url"
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer me"
      class="flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
      :title="link.label"
      :aria-label="link.label"
    >
      <Icon size="1.2rem" :name="link.icon"></Icon>
    </a>
  </div>
</template>
