<script lang="ts" setup>
const visible = ref(true);

type Props = {
  variant?: "info" | "warning" | "danger";
};
const { variant } = withDefaults(defineProps<Props>(), { variant: "info" });
</script>

<template>
  <div
    v-if="visible"
    class="flex items-center p-2 mb-4 rounded-lg"
    :class="`alert-${variant}`"
    role="alert"
  >
    <SvgoWarning class="w-6 h-6" :fontControlled="false"></SvgoWarning>
    <span class="sr-only">Info</span>
    <div class="ms-3 text-sm font-medium max-w-[80%]">
      <slot></slot>
    </div>
    <button
      type="button"
      class="ms-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 inline-flex items-center justify-center h-8 w-8"
      :class="`alert-button-${variant}`"
      @click="visible = false"
      aria-label="Close"
    >
      <span class="sr-only">Close</span>
      <SvgoClose width="20" :style="{ color: 'transparent' }"></SvgoClose>
    </button>
  </div>
</template>

<style scoped lang="postcss">
.alert-info {
  @apply bg-blue-50 text-blue-800;
}

.alert-button-info {
  @apply bg-blue-50 text-blue-500 focus:ring-blue-400 hover:bg-blue-200;
}

.alert-danger {
  @apply bg-red-50 text-red-800;
}

.alert-button-danger {
  @apply bg-red-50 text-red-500 focus:ring-red-400 hover:bg-red-200;
}

.alert-warning {
  @apply bg-yellow-50 text-yellow-800;
}

.alert-button-warning {
  @apply bg-yellow-50 text-yellow-500 focus:ring-yellow-400 hover:bg-yellow-200;
}
</style>
