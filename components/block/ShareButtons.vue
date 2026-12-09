<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";

// `compact` only shows a share button and a copy link button (used in the post cards)
const props = defineProps<{
  postId: string;
  url: string;
  title: string;
  compact?: boolean;
}>();

const { countShare } = usePostCounters(props.postId);

const toast = reactive({
  text: "",
  type: "warning",
});
const toastRef = ref<InstanceType<typeof Toast> | null>(null);

const showToast = (text: string, type: "success" | "error"): void => {
  toast.text = text;
  toast.type = type;
  toastRef.value?.show();
};

// The native share menu is only available in some browsers (mostly mobile)
const canShareNatively = ref(false);
onMounted(() => {
  canShareNatively.value = typeof navigator.share === "function";
});

const encodedUrl = computed(() => encodeURIComponent(props.url));
const encodedTitle = computed(() => encodeURIComponent(props.title));

const networks = computed(() => [
  {
    name: "X",
    icon: "tabler:brand-x",
    href: `https://twitter.com/intent/tweet?url=${encodedUrl.value}&text=${encodedTitle.value}`,
  },
  {
    name: "LinkedIn",
    icon: "tabler:brand-linkedin",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl.value}`,
  },
  {
    name: "Facebook",
    icon: "tabler:brand-facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl.value}`,
  },
  {
    name: "WhatsApp",
    icon: "tabler:brand-whatsapp",
    href: `https://wa.me/?text=${encodedTitle.value}%20${encodedUrl.value}`,
  },
]);

const shareNatively = async (): Promise<void> => {
  try {
    await navigator.share({ title: props.title, url: props.url });
    countShare();
  } catch {
    // The user closed the share menu
  }
};

// In compact mode, the networks are shown in a menu when the browser has no native share menu
const menuOpen = ref(false);

const handleCompactShare = (): void => {
  if (canShareNatively.value) shareNatively();
  else menuOpen.value = !menuOpen.value;
};

const copyLink = async (): Promise<void> => {
  try {
    await navigator.clipboard.writeText(props.url);
    showToast("Link copied to the clipboard!", "success");
    countShare();
  } catch {
    showToast("The link could not be copied.", "error");
  }
};

const onOpenNetwork = (): void => {
  menuOpen.value = false;
  countShare();
};

const buttonClass =
  "flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors";
</script>

<template>
  <div v-if="compact" class="flex items-center gap-2">
    <div v-click-outside="() => (menuOpen = false)" class="relative">
      <button
        type="button"
        :class="buttonClass"
        title="Share"
        aria-label="Share"
        :aria-expanded="menuOpen"
        @click="handleCompactShare"
      >
        <Icon size="1.2rem" name="tabler:share"></Icon>
      </button>
      <div
        v-if="menuOpen"
        class="absolute right-0 bottom-full mb-2 z-10 flex items-center gap-2 p-2 bg-white border border-gray-200 rounded-full shadow-md"
      >
        <a
          v-for="network in networks"
          :key="network.name"
          :href="network.href"
          target="_blank"
          rel="noopener noreferrer"
          :class="buttonClass"
          :title="`Share on ${network.name}`"
          :aria-label="`Share on ${network.name}`"
          @click="onOpenNetwork"
        >
          <Icon size="1.2rem" :name="network.icon"></Icon>
        </a>
      </div>
    </div>
    <button
      type="button"
      :class="buttonClass"
      title="Copy link"
      aria-label="Copy link"
      @click="copyLink"
    >
      <Icon size="1.2rem" name="tabler:link"></Icon>
    </button>
  </div>
  <div v-else class="flex flex-wrap items-center gap-2">
    <button
      v-if="canShareNatively"
      type="button"
      :class="buttonClass"
      title="Share"
      aria-label="Share"
      @click="shareNatively"
    >
      <Icon size="1.2rem" name="tabler:share"></Icon>
    </button>
    <a
      v-for="network in networks"
      :key="network.name"
      :href="network.href"
      target="_blank"
      rel="noopener noreferrer"
      :class="buttonClass"
      :title="`Share on ${network.name}`"
      :aria-label="`Share on ${network.name}`"
      @click="onOpenNetwork"
    >
      <Icon size="1.2rem" :name="network.icon"></Icon>
    </a>
    <button
      type="button"
      :class="buttonClass"
      title="Copy link"
      aria-label="Copy link"
      @click="copyLink"
    >
      <Icon size="1.2rem" name="tabler:link"></Icon>
    </button>
  </div>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>
