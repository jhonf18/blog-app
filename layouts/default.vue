<script setup lang="ts">
import { metadata } from "~/utils/metadata/metadata";

const { title: siteName, description } = metadata.tags;

// Default values of all the pages, each page can replace them
useHead({
  titleTemplate: (title) => (title ? `${title} | ${siteName}` : siteName),
  // Lets the feed readers and the browsers find the feed
  link: [
    {
      rel: "alternate",
      type: "application/rss+xml",
      title: siteName,
      href: "/rss.xml",
    },
  ],
});
useSeoMeta({
  description,
  ogDescription: description,
  ogType: "website",
});
</script>

<template>
  <!-- The page takes the free height, so the footer is at the bottom in short pages -->
  <div class="flex flex-col min-h-screen">
    <Header></Header>
    <div class="flex-1">
      <slot></slot>
    </div>
    <Footer></Footer>
  </div>
</template>
