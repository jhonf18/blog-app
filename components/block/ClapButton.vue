<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";

// Same limit as MAXIMUM_CLAPS_PER_USER in the server
const MAX_CLAPS_PER_USER = 10;
// Clicks are grouped and sent as a single request after this time
const SEND_DELAY_MS = 1000;

const props = defineProps<{ postId: string }>();
const total = defineModel<number>("total", { default: 0 });

const { getClapsByPost, addClaps } = useFetchClap();
const { userId } = useAuth();

const myClaps = ref(0);
// Claps already shown but not yet saved in the server
const pendingClaps = ref(0);
let sendTimeout: ReturnType<typeof setTimeout> | null = null;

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

const reachedLimit = computed(() => myClaps.value >= MAX_CLAPS_PER_USER);

const loadClaps = async (): Promise<void> => {
  const { claps, error } = await getClapsByPost(props.postId);
  if (error) return;

  total.value = claps.value.reduce((sum, clap) => sum + clap.totalClaps, 0);
  syncMyClaps(claps.value);
};

const syncMyClaps = (claps: { userId: string; totalClaps: number }[]): void => {
  myClaps.value =
    claps.find((clap) => clap.userId === userId.value)?.totalClaps ?? 0;
};

const sendPendingClaps = async (): Promise<void> => {
  if (sendTimeout) clearTimeout(sendTimeout);
  sendTimeout = null;

  const toSend = pendingClaps.value;
  if (!toSend) return;
  pendingClaps.value = 0;

  const { error } = await addClaps(props.postId, toSend);

  if (error) {
    // The optimistic update is undone
    total.value -= toSend;
    myClaps.value -= toSend;
    showToast(error.message, "error");
  }
};

const clap = (): void => {
  if (reachedLimit.value) return;

  total.value++;
  myClaps.value++;
  pendingClaps.value++;

  if (sendTimeout) clearTimeout(sendTimeout);
  sendTimeout = setTimeout(sendPendingClaps, SEND_DELAY_MS);
};

onMounted(loadClaps);
// The user is only known on the client once Clerk is loaded
watch(userId, () => loadClaps());

onBeforeUnmount(sendPendingClaps);
</script>

<template>
  <div class="flex items-center">
    <SignedIn>
      <button
        type="button"
        class="flex items-center justify-center w-10 h-10 rounded-full border transition-colors"
        :class="
          reachedLimit
            ? 'border-gray-200 text-gray-400 cursor-not-allowed'
            : 'border-gray-300 text-gray-700 hover:bg-gray-100'
        "
        :disabled="reachedLimit"
        :title="
          reachedLimit
            ? 'You have reached the maximum number of claps'
            : 'Clap for this post'
        "
        aria-label="Clap for this post"
        @click="clap"
      >
        <Icon size="1.4rem" name="tabler:heart-check"></Icon>
      </button>
    </SignedIn>
    <SignedOut>
      <SignInButton mode="modal">
        <button
          type="button"
          class="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
          title="Log in to clap"
          aria-label="Log in to clap"
        >
          <Icon size="1.4rem" name="tabler:heart-check"></Icon>
        </button>
      </SignInButton>
    </SignedOut>

    <span class="ml-3 text-sm text-gray-600">
      {{ total }} {{ total === 1 ? "clap" : "claps" }}
      <span v-if="myClaps" class="text-xs text-gray-500">
        (you: {{ myClaps }}/{{ MAX_CLAPS_PER_USER }})
      </span>
    </span>
  </div>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>
