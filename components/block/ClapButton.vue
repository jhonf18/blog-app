<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";
import type { IClap } from "~/types/composables/IFetchClap";

const props = defineProps<{ postId: string }>();
const totalModel = defineModel<number>("total", { default: 0 });
// True when the current user has clapped the post
const clappedModel = defineModel<boolean>("clapped", { default: false });

const { getClapsByPost, addClaps } = useFetchClap();
const claps = ref<IClap[]>([]);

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

const saveClaps = async (amount: number): Promise<void> => {
  const { clap: saved, error } = await addClaps(props.postId, amount);

  if (error || !saved.value) {
    showToast(error?.message ?? "Your claps could not be saved.", "error");
    return;
  }

  claps.value = mergeClap(claps.value, saved.value);
};

const { total, myClaps, reachedLimit, clap } = useClapCounter(
  () => claps.value,
  saveClaps
);

// The total and the user claps are also shown at the top of the post
watch(total, (value) => (totalModel.value = value));
watch(myClaps, (value) => (clappedModel.value = value > 0));

onMounted(async () => {
  const { claps: loaded, error } = await getClapsByPost(props.postId);
  if (!error) claps.value = loaded.value;
});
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
        <Icon
          size="1.4rem"
          name="tabler:heart-check"
          :class="{ 'text-secondary': myClaps }"
        ></Icon>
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
