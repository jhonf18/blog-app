<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="modal-outer transition-all duration-300 delay-300"
      @keypress.esc="isOpen = false"
    >
      <div
        ref="modalRef"
        class="modal-backdrop"
        aria-labelledby="modal-title"
        aria-describedby="modal-body"
        @click="close"
      >
        <div
          class="modal transition-all duration-300"
          role="dialog"
          :class="{
            'animate-show-modal': isOpen,
            'animate-hide-modal': !isOpen,
            'max-w-md': size === 'sm',
            'max-w-lg': size === 'md',
            'max-w-3xl': size === 'lg',
          }"
        >
          <header class="modal-header" v-if="showHeader">
            <h5 class="md:text-xl text-lg font-semibold leading-normal">
              <slot name="header">
                {{ title }}
              </slot>
            </h5>
            <div
              class="p-2 font-semibold transition-all duration-300 delay-150 cursor-pointer -mr-2 -mt-2 -mb-2 text-md ml-auto hover:rotate-180"
              @click="closeModal(false)"
            >
              <SvgoClose
                width="25"
                height="25"
                class="text-xl"
                :style="{ color: 'transparent' }"
              />
            </div>
          </header>
          <div
            :style="stylesModalBody"
            class="p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-200 scrollbar-track-gray-100"
          >
            <slot></slot>
          </div>
          <div v-if="hasFooter" class="flex flex-row-reverse px-4 pb-2">
            <Button @click="closeModal(true)" variant="secondary">
              {{ footerButtonText }}
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { IModalEmits, IModalProps } from "~/types/components/IModal";

const { size, title, footerButtonText } = defineProps<IModalProps>();
const emit = defineEmits<IModalEmits>();

const isOpen = ref(false);
const stylesModalBody = ref({
  maxHeight: "100%",
});

const modalRef = ref<HTMLElement | null>(null);

const showHeader = computed(() => !!title);
const hasFooter = computed(() => !!footerButtonText);

onMounted(() => {
  document.addEventListener("keydown", handlerEscape);
});

const closeModal = (fromButton = false) => {
  isOpen.value = false;
  document.body.classList.remove("overflow-hidden");
  emit("close", fromButton ? "button" : undefined);
};

const handlerEscape = (e: KeyboardEvent) => {
  if (e && e.key === "Escape") {
    closeModal();
  }
};

const close = (e: MouseEvent) => {
  if (e.target === modalRef.value) closeModal();
};

const hide = () => {
  isOpen.value = false;
};

const open = async () => {
  document.body.classList.add("overflow-hidden");
  isOpen.value = true;
  await nextTick();

  if (!hasFooter) {
    stylesModalBody.value.maxHeight = "calc(100vh - 1rem - 63px)";
  }
};

defineExpose({
  open,
  hide,
});

onUnmounted(() => {
  document.body.classList.remove("overflow-hidden");
  document.removeEventListener("keydown", handlerEscape);
});
</script>

<style lang="postcss">
.modal-outer {
  @apply fixed w-screen h-screen left-0 top-0 z-30 overflow-hidden;
}

.modal-backdrop {
  background-color: rgba(0, 0, 0, 0.5);
  @apply flex items-center w-screen h-screen transition-all;
}

.modal {
  @apply w-full-1rem lg:w-full max-h-1rem m-auto rounded overflow-hidden;
  background-color: #fafbff;
}

.animate-show-modal {
  animation: show-modal 0.5s;
}

@keyframes show-modal {
  from {
    transform: translateY(-100vh);
  }
  to {
    transform: translateY(0);
  }
}

.animate-hide-modal {
  animation: hide-modal 0.5s;
}

@keyframes hide-modal {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-100vh);
  }
}

.hide-modal {
  transform: translateY(-100vh);
}

.show-modal {
  transform: none;
}

.modal-header {
  @apply flex items-start p-4 justify-between border-b border-gray-300;
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.5s ease;
}
.modal-fade-leave-active {
  transition-delay: 10s;
}
</style>
