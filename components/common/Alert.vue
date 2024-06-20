<script lang="ts" setup>
const visible = ref(true);
</script>

<template>
  <div
    v-if="visible"
    class="flex items-center p-2 mb-4 text-blue-800 rounded-lg bg-blue-50"
    role="alert"
  >
    <SvgoWarning class="w-6 h-6" :fontControlled="false"></SvgoWarning>
    <span class="sr-only">Info</span>
    <div class="ms-3 text-sm font-medium max-w-[80%]">
      <slot></slot>
    </div>
    <button
      type="button"
      class="ms-auto -mx-1.5 -my-1.5 bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex items-center justify-center h-8 w-8"
      @click="visible = false"
      aria-label="Close"
    >
      <span class="sr-only">Close</span>
      <SvgoClose width="20" :style="{ color: 'transparent' }"></SvgoClose>
    </button>
  </div>
</template>
