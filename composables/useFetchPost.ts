import type {
  ICreatePostInput,
  IPost,
  IPostCounters,
  IPostsQuery,
  IPostWithTotals,
} from "~/types/composables/IFetchPost";
import type { IPagination } from "~/types/composables/IFetchApi";

export const useFetchPost = () => {
  const RESOURCE = "/posts";
  const { execute } = useApiFetch();

  const createPost = async (body: ICreatePostInput, options = {}) => {
    const { data, error, loading } = await execute<IPost>(
      "POST",
      `${RESOURCE}/create`,
      {
        body,
        ...options,
      }
    );

    let post = ref<IPost | null>(null);
    if (data) post = ref(data);

    return {
      post,
      loading,
      error,
    };
  };

  const getAllPosts = async (
    query: IPostsQuery = {},
    publicRequest = false
  ) => {
    const URL = publicRequest
      ? `${RESOURCE}/get-all-public`
      : `${RESOURCE}/get-all`;

    const { data, pagination, error, loading } = await execute<
      IPostWithTotals[]
    >("GET", URL, { query }, publicRequest);

    let posts = ref<IPostWithTotals[]>([]);
    if (data) posts = ref(data);

    return {
      posts,
      pagination: ref<IPagination | null>(pagination),
      loading,
      error,
    };
  };

  const getPostBySlug = async (
    slug: string,
    opts = {},
    publicRequest = false
  ) => {
    const URL = publicRequest
      ? `${RESOURCE}/get-by-slug-public/${slug}`
      : `${RESOURCE}/get-by-slug/${slug}`;

    const { data, error, loading } = await execute<IPost>(
      "GET",
      URL,
      opts,
      publicRequest
    );

    let post = ref<IPost | null>(null);
    if (data) post = ref(data);

    return {
      post,
      loading,
      error,
    };
  };

  const updatePost = async (
    id: string,
    body: ICreatePostInput,
    options = {}
  ) => {
    const { data, error, loading } = await execute<IPost>(
      "PUT",
      `${RESOURCE}/update/${id}`,
      {
        body,
        ...options,
      }
    );

    let post = ref<IPost | null>(null);
    if (data) post = ref(data);

    return {
      post,
      loading,
      error,
    };
  };

  const deletePost = async (id: string) => {
    const { error, loading } = await execute(
      "DELETE",
      `${RESOURCE}/delete/${id}`
    );

    return {
      loading,
      error,
    };
  };

  const setVisibility = async (id: string, visible: boolean) => {
    const { error, loading } = await execute(
      "PATCH",
      `${RESOURCE}/set-visibility/${id}`,
      {
        body: { visible },
      }
    );

    return {
      loading,
      error,
    };
  };

  const addToCounter = async (
    postId: string,
    action: "add-view" | "add-share"
  ) => {
    const { data, error, loading } = await execute<IPostCounters>(
      "POST",
      `${RESOURCE}/${postId}/${action}`,
      {},
      true
    );

    const counters = ref<IPostCounters | null>(data);

    return {
      counters,
      loading,
      error,
    };
  };

  const addView = (postId: string) => addToCounter(postId, "add-view");

  const addShare = (postId: string) => addToCounter(postId, "add-share");

  return {
    createPost,
    getAllPosts,
    getPostBySlug,
    updatePost,
    deletePost,
    setVisibility,
    addView,
    addShare,
  };
};
