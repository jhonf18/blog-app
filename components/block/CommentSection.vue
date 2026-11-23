<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";
import type { IComment } from "~/types/composables/IFetchComment";

const props = defineProps<{ postId: string }>();

const { getCommentsByPost, createComment, replyComment } = useFetchComment();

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

onMounted(loadComments);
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
        :on-reply="onReplyComment"
      ></CommentItem>
    </div>
  </section>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>
