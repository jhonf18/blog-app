import type { ICreatePostInput, IPost } from "~/types/composables/IFetchPost";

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

  const getAllPosts = async (opts = {}, publicRequest = false) => {
    const { data, error, loading } = await execute<IPost[]>(
      "GET",
      `${RESOURCE}/get-all`,
      opts,
      publicRequest
    );

    let posts = reactive<IPost[]>([]);
    if (data) posts = reactive(data);

    return {
      posts,
      loading,
      error,
    };
  };

  const getPostBySlug = async (slug: string, opts = {}) => {
    const { data, error, loading } = await execute<IPost>(
      "GET",
      `${RESOURCE}/get-by-slug/${slug}`,
      opts
    );

    let post = ref<IPost | null>(null);
    if (data) post = ref(data);

    return {
      post,
      loading,
      error,
    };
  };

  return { createPost, getAllPosts, getPostBySlug };
};
