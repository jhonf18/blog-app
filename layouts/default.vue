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
  <div>
    <Header></Header>
    <slot></slot>
  </div>
</template>
