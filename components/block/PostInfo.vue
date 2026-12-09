<script setup lang="ts">
const props = defineProps<{
  postId: string;
  // Without value until the browser gets them
  totalViews?: number;
  totalShares?: number;
  updatedAt?: string;
  readingTime: number;
  totalClaps: number;
  hasClapped?: boolean;
  url: string;
  title: string;
}>();

const formattedUpdatedAt = computed(() => formatDate(props.updatedAt));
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
        {{ readingTime }} min read
      </span>
      <span class="flex items-center">
        <Icon
          size="1.1rem"
          name="tabler:heart-check"
          class="mr-1"
          :class="{ 'text-secondary': hasClapped }"
        ></Icon>
        {{ totalClaps }} {{ totalClaps === 1 ? "clap" : "claps" }}
      </span>
      <span v-if="totalViews !== undefined" class="flex items-center">
        <Icon size="1.1rem" name="tabler:eye" class="mr-1"></Icon>
        {{ totalViews }} {{ totalViews === 1 ? "view" : "views" }}
      </span>
      <span v-if="totalShares !== undefined" class="flex items-center">
        <Icon size="1.1rem" name="tabler:share" class="mr-1"></Icon>
        {{ totalShares }} {{ totalShares === 1 ? "share" : "shares" }}
      </span>
    </div>
    <ShareButtons :post-id="postId" :url="url" :title="title"></ShareButtons>
  </div>
</template>
