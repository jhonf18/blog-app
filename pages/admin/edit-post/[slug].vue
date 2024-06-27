<script setup lang="ts">
const itemsBreadcrumb = reactive([
  { name: "Home", to: "/" },
  { name: "Manage posts", to: "/admin/manage-posts" },
  { name: "Edit", current: true, to: "/" },
]);
</script>
<template>
  <div class="px-5">
    <Breadcrumb :items="itemsBreadcrumb"></Breadcrumb>
  </div>
</template>
