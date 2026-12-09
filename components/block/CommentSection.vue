<script setup lang="ts">
import type Modal from "~/components/common/Modal.vue";
import type Toast from "~/components/common/Toast.vue";
import type { ICommentClap } from "~/types/composables/IFetchClap";
import type { IComment } from "~/types/composables/IFetchComment";

const props = defineProps<{ postId: string }>();

const {
  getCommentsByPost,
  createComment,
  replyComment,
  updateComment,
  deleteComment,
} = useFetchComment();
const { getCommentClapsByPost, addCommentClaps } = useFetchClap();

const comments = ref<IComment[]>([]);
const loading = ref(true);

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

// Root comments and replies grouped by the id of their parent
const rootComments = computed(() =>
  comments.value.filter((comment) => !comment.parent)
);

const childrenByParent = computed(() => {
  const map = new Map<string, IComment[]>();

  for (const comment of comments.value) {
    if (!comment.parent) continue;
    const siblings = map.get(comment.parent) ?? [];
    siblings.push(comment);
    map.set(comment.parent, siblings);
  }

  return map;
});

// The claps of all the comments are asked once and grouped by comment
const commentClaps = ref<ICommentClap[]>([]);

const clapsByComment = computed(() => {
  const map = new Map<string, ICommentClap[]>();

  for (const clap of commentClaps.value) {
    const claps = map.get(clap.commentId) ?? [];
    claps.push(clap);
    map.set(clap.commentId, claps);
  }

  return map;
});

const loadCommentClaps = async (): Promise<void> => {
  const { claps, error } = await getCommentClapsByPost(props.postId);
  if (!error) commentClaps.value = claps.value;
};

const onClapComment = async (
  commentId: string,
  amount: number
): Promise<void> => {
  const { clap, error } = await addCommentClaps(props.postId, commentId, amount);

  if (error || !clap.value) {
    showToast(error?.message ?? "Your claps could not be saved.", "error");
    return;
  }

  commentClaps.value = mergeClap(commentClaps.value, clap.value);
};

const loadComments = async (): Promise<void> => {
  loading.value = true;
  const { comments: loaded, error } = await getCommentsByPost(props.postId);

  if (error) showToast(error.message, "error");
  else comments.value = loaded.value;

  loading.value = false;
};

const onCreateComment = async (content: string): Promise<boolean> => {
  const { comment, error } = await createComment(props.postId, content);

  if (error || !comment.value) {
    showToast(error?.message ?? "The comment could not be created.", "error");
    return false;
  }

  comments.value.push(comment.value);
  showToast("Comment published successfully!", "success");
  return true;
};

const onReplyComment = async (
  parentId: string,
  content: string
): Promise<boolean> => {
  const { comment, error } = await replyComment(props.postId, parentId, content);

  if (error || !comment.value) {
    showToast(error?.message ?? "The reply could not be created.", "error");
    return false;
  }

  // The server may not return the parent, so it is set here
  comments.value.push({ ...comment.value, parent: parentId });
  showToast("Reply published successfully!", "success");
  return true;
};

const onEditComment = async (
  commentId: string,
  content: string
): Promise<boolean> => {
  const { comment, error } = await updateComment(
    props.postId,
    commentId,
    content
  );

  if (error || !comment.value) {
    showToast(error?.message ?? "The comment could not be updated.", "error");
    return false;
  }

  // The server sanitizes the content, so the saved one is shown
  const saved = comment.value.content;
  comments.value = comments.value.map((current) =>
    current.id === commentId ? { ...current, content: saved } : current
  );
  showToast("Comment updated successfully!", "success");
  return true;
};

const modalDeleteRef = ref<InstanceType<typeof Modal> | null>(null);
const commentToDelete = ref<IComment | null>(null);
const processingRequest = ref(false);

const openDeleteModal = (comment: IComment): void => {
  commentToDelete.value = comment;
  modalDeleteRef.value?.open();
};

const onCloseModalDelete = async (from?: string): Promise<void> => {
  const comment = commentToDelete.value;
  if (from !== "button" || !comment || processingRequest.value) return;

  processingRequest.value = true;
  const { error } = await deleteComment(props.postId, comment.id);

  if (error) {
    showToast(error.message, "error");

    // The list is outdated: someone replied or the comment no longer exists
    if (["COMMENT_HAS_REPLIES", "COMMENT_NOT_FOUND"].includes(error.code)) {
      const { comments: loaded, error: loadError } = await getCommentsByPost(
        props.postId
      );
      if (!loadError) comments.value = loaded.value;
    }
  } else {
    comments.value = comments.value.filter(
      (current) => current.id !== comment.id
    );
    showToast("Comment deleted successfully!", "success");
  }

  processingRequest.value = false;
};

onMounted(loadComments);
onMounted(loadCommentClaps);
</script>

<template>
  <section class="max-w-screen-md mx-auto px-4 mb-12 sm:mb-20 mt-10 sm:mt-16 container-post">
    <h2 class="text-2xl font-bold mb-4">
      Comments
      <span v-if="!loading" class="text-sm font-normal text-gray-500">
        ({{ comments.length }})
      </span>
    </h2>

    <SignedIn>
      <CommentForm :on-submit="onCreateComment"></CommentForm>
    </SignedIn>
    <SignedOut>
      <div class="border rounded p-4 text-center text-gray-600">
        <p class="mb-3">Log in to join the conversation.</p>
        <div class="flex justify-center">
          <SignInButton mode="modal">
            <Button variant="primary">Log in to comment</Button>
          </SignInButton>
        </div>
      </div>
    </SignedOut>

    <p v-if="loading" class="mt-8 text-gray-600">Loading comments...</p>
    <p v-else-if="!rootComments.length" class="mt-8 text-gray-600">
      Be the first to comment.
    </p>
    <div v-else>
      <CommentItem
        v-for="comment in rootComments"
        :key="comment.id"
        :comment="comment"
        :children-by-parent="childrenByParent"
        :claps-by-comment="clapsByComment"
        :on-clap="onClapComment"
        :on-reply="onReplyComment"
        :on-edit="onEditComment"
        :on-delete="openDeleteModal"
      ></CommentItem>
    </div>
  </section>
  <Modal
    size="sm"
    footer-button-text="Delete comment"
    ref="modalDeleteRef"
    @close="onCloseModalDelete"
  >
    <div class="flex flex-col">
      <h3>Delete comment</h3>
      <p class="mt-4">
        Are you sure you want to delete this comment? This action is
        irreversible.
      </p>
    </div>
  </Modal>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>
