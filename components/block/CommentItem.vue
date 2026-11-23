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
const showReplyForm = ref(false);

// Past the maximum depth the replies stop moving to the right
const indentClass = computed(() =>
  props.depth < MAX_INDENT_DEPTH ? "ml-4 sm:ml-8 pl-4 border-l" : ""
);

const initial = computed(
  () => props.comment.user.name?.charAt(0).toUpperCase() || "?"
);

const reply = async (content: string): Promise<boolean> => {
  const saved = await props.onReply(props.comment.id, content);
  if (saved) showReplyForm.value = false;
  return saved;
};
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
      <span class="font-medium text-sm">{{ comment.user.name }}</span>
    </div>

    <EditorView :model-value="comment.content"></EditorView>

    <button
      v-if="isSignedIn"
      type="button"
      class="text-sm text-gray-600 hover:text-gray-900 mt-1"
      @click="showReplyForm = !showReplyForm"
    >
      {{ showReplyForm ? "Cancel" : "Reply" }}
    </button>

    <div v-if="showReplyForm" class="mt-3">
      <CommentForm
        :on-submit="reply"
        placeholder="Write your reply here..."
        submit-label="Reply"
      ></CommentForm>
    </div>

    <div v-if="replies.length" :class="indentClass">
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
