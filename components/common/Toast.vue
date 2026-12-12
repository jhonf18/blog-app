<template>
  <Teleport to="body">
    <div v-if="visible" class="toast-wraper" :class="`toast-${type}`">
      <div class="content" :class="{ 'show-toast': visible }">
        <div class="mr-2">
          <SvgoWarning v-if="type === 'warning'" class="toast-icon" />
          <SvgoSuccess
            v-if="type === 'success' || type === 'danger'"
            class="toast-icon"
          />
        </div>
        <span class="mr-2 text-sm w-56 max-w-56">
          {{ text }}
        </span>
        <button
          class="button-close"
          type="button"
          aria-label="Cerrar notificación"
          @click="hide"
        >
          <SvgoClose width="20" :style="{ color: 'transparent' }"></SvgoClose>
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
const { type, visibleTime } = defineProps({
  type: {
    type: String,
    required: false,
    default: "error", //error, warning, success
  },
  visibleTime: {
    type: Number,
    required: false,
    default: 3,
  },
  text: {
    type: String,
    required: false,
    default: null,
  },
});

const visible = ref(false);
const toastContent = ref<{ type: string; visibleTime: number }>({} as any);
let timeout = ref(null);

onMounted(() => {
  toastContent.value = {
    type: type,
    visibleTime: visibleTime,
  };
});

const show = () => {
  visible.value = true;
  startCountDown();
};

const startCountDown = () => {
  timeout = setTimeout(() => {
    visible.value = false;
  }, toastContent.value.visibleTime * 1000) as any;
};

const hide = () => {
  visible.value = false;
  clearTimeout(timeout as any);
};

onBeforeUnmount(() => {
  visible.value = false;
  clearTimeout(timeout as any);
});

defineExpose({
  show,
  hide,
});
</script>

<style scoped lang="postcss">
.toast-wraper {
  @apply fixed z-50 left-8 bottom-8 grid shadow-md rounded-md;
}

.content {
  @apply flex items-center px-3 py-4 bg-white relative rounded-md overflow-hidden;
}

.content::before {
  content: "";
  @apply absolute top-0 left-0 w-full h-1;
}

.toast-error .content::before {
  @apply bg-red-600;
}

.toast-success .content::before {
  @apply bg-green-600;
}

.toast-warning .content::before {
  @apply bg-yellow-500;
}

.toast-default .content::before {
  @apply bg-primary-light;
}

.toast-icon {
  @apply stroke-current w-5 h-5;
}

.toast-error .toast-icon {
  @apply text-red-600;
}

.toast-success .toast-icon {
  @apply text-green-600;
}

.toast-warning .toast-icon {
  @apply text-yellow-500;
}

.toast-default .toast-icon {
  @apply text-secondary;
}

.button-close {
  @apply rounded-full hover:bg-gray-200 w-7 h-7 flex justify-center items-center;
}

.show-toast {
  animation: show-toast 0.3s;
}

@keyframes show-toast {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}
</style>
