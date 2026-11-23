<script setup lang="ts">
// TODO: Use the reading time from the server when it provides it
const READING_TIME = "5 min read";

const props = defineProps<{
  updatedAt?: string;
  totalClaps: number;
  url: string;
  title: string;
}>();

const formattedUpdatedAt = computed(() => {
  if (!props.updatedAt) return "";

  const date = new Date(props.updatedAt);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
});
</script>

<template>
  <div
    class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 text-sm text-gray-600"
  >
    <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span v-if="formattedUpdatedAt" class="flex items-center">
        <Icon size="1.1rem" name="tabler:calendar" class="mr-1"></Icon>
        Updated
        <time :datetime="updatedAt" class="ml-1">{{ formattedUpdatedAt }}</time>
      </span>
      <span class="flex items-center">
        <Icon size="1.1rem" name="tabler:clock" class="mr-1"></Icon>
        {{ READING_TIME }}
      </span>
      <span class="flex items-center">
        <Icon size="1.1rem" name="tabler:heart-check" class="mr-1"></Icon>
        {{ totalClaps }} {{ totalClaps === 1 ? "clap" : "claps" }}
      </span>
    </div>
    <ShareButtons :url="url" :title="title"></ShareButtons>
  </div>
</template>
