<script setup lang="ts">
interface IItem {
  name: string;
  to: string;
  current?: boolean;
}

interface IBreadcrumbProps {
  items: IItem[];
}
const { items } = defineProps<IBreadcrumbProps>();
</script>

<template>
  <nav class="flex" aria-label="Breadcrumb" v-if="items && items.length > 0">
    <ol
      class="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse"
    >
      <li class="inline-flex items-center" v-for="(item, index) in items">
        <Icon name="tabler:chevron-right" v-if="index !== 0"></Icon>
        <nuxt-link
          v-if="!item.current"
          :to="item.to"
          :class="{ 'ms-1': index !== 0 }"
          class="inline-flex items-center text-sm font-medium text-gray-700 hover:text-secondary"
        >
          {{ item.name }}
        </nuxt-link>
        <span
          v-if="item.current"
          class="ms-1 text-sm font-medium text-gray-500 md:ms-2 truncate max-w-[14rem] sm:max-w-md"
        >
          {{ item.name }}
        </span>
      </li>
    </ol>
  </nav>
</template>
