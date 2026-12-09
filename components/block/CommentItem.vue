<script setup lang="ts">
import type { ICommentClap } from "~/types/composables/IFetchClap";
import type { IComment } from "~/types/composables/IFetchComment";

const MAX_INDENT_DEPTH = 3;

const props = withDefaults(
  defineProps<{
    comment: IComment;
    // Replies grouped by the id of their parent comment
    childrenByParent: Map<string, IComment[]>;
    // Claps grouped by the id of their comment
    clapsByComment: Map<string, ICommentClap[]>;
    onClap: (commentId: string, amount: number) => Promise<void>;
    onReply: (parentId: string, content: string) => Promise<boolean>;
    onEdit: (commentId: string, content: string) => Promise<boolean>;
    // Asks for confirmation before deleting
    onDelete: (comment: IComment) => void;
    depth?: number;
  }>(),
  { depth: 0 }
);

const { isSignedIn } = useUser();
const { userId } = useAuth();

const isOwn = computed(() => props.comment.user.id === userId.value);
const editing = ref(false);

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

const saveEdit = async (content: string): Promise<boolean> => {
  const saved = await props.onEdit(props.comment.id, content);
  if (saved) editing.value = false;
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

    <CommentForm
      v-if="editing"
      :on-submit="saveEdit"
      :on-cancel="() => (editing = false)"
      :initial-content="comment.content"
      placeholder="Edit your comment..."
      submit-label="Save"
    ></CommentForm>
    <EditorView v-else :model-value="comment.content"></EditorView>

    <div class="flex items-center gap-4 mt-1">
      <CommentClapButton
        :claps="clapsByComment.get(comment.id) ?? []"
        :send="(amount: number) => onClap(comment.id, amount)"
      ></CommentClapButton>
      <button
        v-if="canToggle"
        type="button"
        class="text-sm text-gray-600 hover:text-gray-900"
        @click="showReplies = !showReplies"
      >
        {{ showReplies ? "Hide" : "Reply" }}
        <span v-if="!showReplies && replies.length" class="text-xs text-gray-500">
          ({{ replies.length }})
        </span>
      </button>
      <template v-if="isOwn && !editing">
        <button
          type="button"
          class="text-sm text-gray-600 hover:text-gray-900"
          @click="editing = true"
        >
          Edit
        </button>
        <!-- A comment with replies cannot be deleted -->
        <button
          v-if="!replies.length"
          type="button"
          class="text-sm text-gray-600 hover:text-red-600"
          @click="onDelete(comment)"
        >
          Delete
        </button>
      </template>
    </div>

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
        :claps-by-comment="clapsByComment"
        :on-clap="onClap"
        :on-reply="onReply"
        :on-edit="onEdit"
        :on-delete="onDelete"
        :depth="depth + 1"
      ></CommentItem>
    </div>
  </article>
</template>
