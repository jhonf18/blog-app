<template>
  <component
    :is="to ? nuxtLinkComponent : 'button'"
    :to="to"
    :type="type"
    class="button flex justify-center items-center"
    :class="`button-${variant} button-${size}`"
  >
    <SvgoSpinner name="spinner" v-if="loading" class="mr-2"></SvgoSpinner>
    <slot></slot>
  </component>
</template>

<script lang="ts" setup>
const { to, variant, size } = defineProps({
  to: { type: String, required: false, default: null },
  variant: { type: String, required: false, default: "default" },
  size: { type: String, required: false, default: "md" },
  type: { type: String, required: false, default: "button" },
  loading: { type: Boolean, required: false, default: false },
});

const nuxtLinkComponent = resolveComponent("nuxt-link");
</script>
