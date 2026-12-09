import type {
  IComment,
  IRawComment,
} from "~/types/composables/IFetchComment";

// Keeps only the public fields (the server may send the email and the post)
const normalizeComment = (raw: IRawComment): IComment => {
  const parent = typeof raw.parent === "string" ? raw.parent : raw.parent?.id;

  return {
    id: raw.id,
    content: raw.content,
    user: {
      id: raw.user.id,
      name: raw.user.name,
      avatar: raw.user.avatar,
      hasAvatar: raw.user.hasAvatar,
    },
    ...(parent ? { parent } : {}),
    ...(raw.createdAt ? { createdAt: raw.createdAt } : {}),
  };
};

export const useFetchComment = () => {
  const RESOURCE = "/posts";
  const { execute } = useApiFetch();

  const getCommentsByPost = async (postId: string, opts = {}) => {
    const { data, error, loading } = await execute<IRawComment[]>(
      "GET",
      `${RESOURCE}/${postId}/get-comments`,
      opts,
      true
    );

    const comments = ref<IComment[]>(data ? data.map(normalizeComment) : []);

    return {
      comments,
      loading,
      error,
    };
  };

  const createComment = async (postId: string, content: string) => {
    const { data, error, loading } = await execute<IRawComment>(
      "POST",
      `${RESOURCE}/${postId}/create-comment`,
      { body: { content } }
    );

    const comment = ref<IComment | null>(data ? normalizeComment(data) : null);

    return {
      comment,
      loading,
      error,
    };
  };

  const replyComment = async (
    postId: string,
    commentId: string,
    content: string
  ) => {
    const { data, error, loading } = await execute<IRawComment>(
      "POST",
      `${RESOURCE}/${postId}/reply-comment/${commentId}`,
      { body: { content } }
    );

    const comment = ref<IComment | null>(data ? normalizeComment(data) : null);

    return {
      comment,
      loading,
      error,
    };
  };

  const updateComment = async (
    postId: string,
    commentId: string,
    content: string
  ) => {
    const { data, error, loading } = await execute<IRawComment>(
      "PUT",
      `${RESOURCE}/${postId}/update-comment/${commentId}`,
      { body: { content } }
    );

    const comment = ref<IComment | null>(data ? normalizeComment(data) : null);

    return {
      comment,
      loading,
      error,
    };
  };

  const deleteComment = async (postId: string, commentId: string) => {
    const { error, loading } = await execute(
      "DELETE",
      `${RESOURCE}/${postId}/delete-comment/${commentId}`
    );

    return {
      loading,
      error,
    };
  };

  return {
    getCommentsByPost,
    createComment,
    replyComment,
    updateComment,
    deleteComment,
  };
};
