import type {
  IClap,
  ICommentClap,
} from "~/types/composables/IFetchClap";

export const useFetchClap = () => {
  const RESOURCE = "/posts";
  const { execute } = useApiFetch();

  const getClapsByPost = async (postId: string, opts = {}) => {
    const { data, error, loading } = await execute<IClap[]>(
      "GET",
      `${RESOURCE}/${postId}/get-claps`,
      opts,
      true
    );

    const claps = ref<IClap[]>(data ?? []);

    return {
      claps,
      loading,
      error,
    };
  };

  // The server adds `totalClaps` to the claps the user already has
  const addClaps = async (postId: string, totalClaps: number) => {
    const { data, error, loading } = await execute<IClap>(
      "POST",
      `${RESOURCE}/${postId}/add-clap`,
      { body: { totalClaps } }
    );

    const clap = ref<IClap | null>(data ?? null);

    return {
      clap,
      loading,
      error,
    };
  };

  // Claps of all the comments of the post
  const getCommentClapsByPost = async (postId: string, opts = {}) => {
    const { data, error, loading } = await execute<ICommentClap[]>(
      "GET",
      `${RESOURCE}/${postId}/get-comment-claps`,
      opts,
      true
    );

    const claps = ref<ICommentClap[]>(data ?? []);

    return {
      claps,
      loading,
      error,
    };
  };

  const addCommentClaps = async (
    postId: string,
    commentId: string,
    totalClaps: number
  ) => {
    const { data, error, loading } = await execute<ICommentClap>(
      "POST",
      `${RESOURCE}/${postId}/add-comment-clap/${commentId}`,
      { body: { totalClaps } }
    );

    const clap = ref<ICommentClap | null>(data ?? null);

    return {
      clap,
      loading,
      error,
    };
  };

  return {
    getClapsByPost,
    addClaps,
    getCommentClapsByPost,
    addCommentClaps,
  };
};
