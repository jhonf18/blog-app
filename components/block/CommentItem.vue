<script setup lang="ts">
import type { IComment } from "~/types/composables/IFetchComment";

const MAX_INDENT_DEPTH = 3;

const props = withDefaults(
  defineProps<{
    comment: IComment;
    // Replies grouped by the id of their parent comment
    childrenByParent: Map<string, IComment[]>;
    onReply: (parentId: string, content: string) => Promise<boolean>;
    depth?: number;
  }>(),
  { depth: 0 }
);

const { isSignedIn } = useUser();

const replies = computed(() => props.childrenByParent.get(props.comment.id) ?? []);
// Replies and the reply form stay hidden until the reply button is clicked
const showReplies = ref(false);

// Past the maximum depth the replies stop moving to the right
const indentClass = computed(() =>
  props.depth < MAX_INDENT_DEPTH ? "ml-2 sm:ml-8 pl-3 sm:pl-4 border-l" : ""
);

const initial = computed(
  () => props.comment.user.name?.charAt(0).toUpperCase() || "?"
);

const formattedDate = computed(() => {
  if (!props.comment.createdAt) return "";

  const date = new Date(props.comment.createdAt);
  if (Number.isNaN(date.getTime())) return "";

  // Builds "Mon 22 Nov, 2026 11:23 am"
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value])
  );

  return `${parts.weekday} ${parts.day} ${parts.month}, ${parts.year} ${
    parts.hour
  }:${parts.minute} ${parts.dayPeriod.toLowerCase()}`;
});

// The button is useful to read the replies or to write one
const canToggle = computed(() => isSignedIn.value || replies.value.length > 0);

// The panel stays open after replying so the new reply is visible
const reply = (content: string): Promise<boolean> =>
  props.onReply(props.comment.id, content);
</script>

<template>
  <article class="mt-6">
    <div class="flex items-center mb-2">
      <img
        v-if="comment.user.hasAvatar && comment.user.avatar"
        :src="comment.user.avatar"
        :alt="comment.user.name"
        class="w-8 h-8 rounded-full mr-3 object-cover"
      />
      <span
        v-else
        class="w-8 h-8 rounded-full mr-3 bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-medium"
      >
        {{ initial }}
      </span>
      <div class="flex flex-col">
        <span class="font-medium text-sm">{{ comment.user.name }}</span>
        <time
          v-if="formattedDate"
          :datetime="comment.createdAt"
          class="text-xs text-gray-500"
        >
          {{ formattedDate }}
        </time>
      </div>
    </div>

    <EditorView :model-value="comment.content"></EditorView>

    <button
      v-if="canToggle"
      type="button"
      class="text-sm text-gray-600 hover:text-gray-900 mt-1"
      @click="showReplies = !showReplies"
    >
      {{ showReplies ? "Hide" : "Reply" }}
      <span v-if="!showReplies && replies.length" class="text-xs text-gray-500">
        ({{ replies.length }})
      </span>
    </button>

    <div v-if="showReplies && isSignedIn" class="mt-3">
      <CommentForm
        :on-submit="reply"
        placeholder="Write your reply here..."
        submit-label="Reply"
      ></CommentForm>
    </div>

    <div v-if="showReplies && replies.length" :class="indentClass">
      <CommentItem
        v-for="child in replies"
        :key="child.id"
        :comment="child"
        :children-by-parent="childrenByParent"
        :on-reply="onReply"
        :depth="depth + 1"
      ></CommentItem>
    </div>
  </article>
</template>
