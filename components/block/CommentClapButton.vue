<script setup lang="ts">
import type { ICommentClap } from "~/types/composables/IFetchClap";

const props = defineProps<{
  // Claps of this comment, one item per user
  claps: ICommentClap[];
  send: (amount: number) => Promise<void>;
}>();

const { total, myClaps, reachedLimit, clap } = useClapCounter(
  () => props.claps,
  (amount) => props.send(amount)
);

const title = computed(() => {
  if (reachedLimit.value) return "You have reached the maximum number of claps";
  if (!myClaps.value) return "Clap for this comment";

  return `Clap for this comment (you: ${myClaps.value}/${MAX_CLAPS_PER_USER})`;
});

const buttonClass = "flex items-center gap-1 text-sm text-gray-600";
</script>

<template>
  <div class="flex items-center">
    <SignedIn>
      <button
        type="button"
        :class="[
          buttonClass,
          reachedLimit ? 'cursor-not-allowed' : 'hover:text-gray-900',
        ]"
        :disabled="reachedLimit"
        :title="title"
        :aria-label="`${title}. Total claps: ${total}`"
        @click="clap"
      >
        <Icon
          size="1.1rem"
          name="tabler:heart-check"
          :class="{ 'text-secondary': myClaps }"
        ></Icon>
        {{ total }}
      </button>
    </SignedIn>
    <SignedOut>
      <SignInButton mode="modal">
        <button
          type="button"
          :class="[buttonClass, 'hover:text-gray-900']"
          title="Log in to clap"
          :aria-label="`Log in to clap. Total claps: ${total}`"
        >
          <Icon size="1.1rem" name="tabler:heart-check"></Icon>
          {{ total }}
        </button>
      </SignInButton>
    </SignedOut>
  </div>
</template>
