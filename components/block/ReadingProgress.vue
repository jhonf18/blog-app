<script setup lang="ts">
// Thin bar at the top of the page that shows how much of the target element was read
const props = defineProps<{ target: HTMLElement | null }>();

const progress = ref(0);
let frame = 0;
let resizeObserver: ResizeObserver | null = null;

const update = (): void => {
  frame = 0;
  if (!props.target) return;

  const { top, height } = props.target.getBoundingClientRect();
  // The element is read when its end reaches the end of the screen
  const scrollable = height - window.innerHeight;

  progress.value =
    scrollable > 0 ? Math.min(1, Math.max(0, -top / scrollable)) : 0;
};

// The scroll fires many times per frame, so only one update is made per frame
const requestUpdate = (): void => {
  if (!frame) frame = requestAnimationFrame(update);
};

onMounted(() => {
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  // The images and formulas change the height after the first render
  if (typeof ResizeObserver === "function") {
    resizeObserver = new ResizeObserver(requestUpdate);
  }
  // Not immediate: the server has no animation frames
  watch(
    () => props.target,
    (target, previous) => {
      if (previous) resizeObserver?.unobserve(previous);
      if (target) resizeObserver?.observe(target);
      requestUpdate();
    },
    { immediate: true, flush: "post" }
  );
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", requestUpdate);
  window.removeEventListener("resize", requestUpdate);
  resizeObserver?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <!-- Decorative, the reader already sees the scroll bar of the browser -->
  <div
    aria-hidden="true"
    class="fixed top-0 inset-x-0 z-50 h-1 pointer-events-none"
  >
    <div
      class="h-full bg-secondary origin-left"
      :style="{ transform: `scaleX(${progress})` }"
    ></div>
  </div>
</template>
