<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const props = defineProps<{
  page: number;
  totalPages: number;
  // Location of each page, so they are real links
  toPage: (page: number) => RouteLocationRaw;
}>();

const router = useRouter();
const hrefOf = (page: number): string =>
  router.resolve(props.toPage(page)).fullPath;
</script>

<template>
  <nav class="flex items-center justify-center gap-4" aria-label="Pagination">
    <Button v-if="page > 1" :to="hrefOf(page - 1)" variant="outline">
      <Icon size="1.1rem" name="tabler:arrow-left" class="mr-1"></Icon>
      Previous
    </Button>
    <Button v-else variant="outline" class="invisible" aria-hidden="true">
      <Icon size="1.1rem" name="tabler:arrow-left" class="mr-1"></Icon>
      Previous
    </Button>

    <span class="text-sm text-gray-600">
      Page {{ page }} of {{ totalPages }}
    </span>

    <Button v-if="page < totalPages" :to="hrefOf(page + 1)" variant="outline">
      Next
      <Icon size="1.1rem" name="tabler:arrow-right" class="ml-1"></Icon>
    </Button>
    <Button v-else variant="outline" class="invisible" aria-hidden="true">
      Next
      <Icon size="1.1rem" name="tabler:arrow-right" class="ml-1"></Icon>
    </Button>
  </nav>
</template>
