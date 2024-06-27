import type { AsyncDataOptions } from "#app";
import type { FetchOptions } from "ofetch";
import FetchFactory from "../factory";
import type {
  IGetAllPostsResponse,
  IGetPostBySlugResponse,
  IPost,
} from "./types/post";
import type { IErrorFetchData, IErrorFetchingData } from "~/types/IError";

// TODO: Refactor code
class PostGetModule extends FetchFactory {
  private RESOURCE = "/posts";

  async getAllPosts(asyncDataOptions?: AsyncDataOptions<IGetAllPostsResponse>) {
    const { data, pending, error, refresh, clear } = await useAsyncData<
      IGetAllPostsResponse,
      IErrorFetchingData
    >(
      "posts",
      () => {
        const fetchOptions: FetchOptions<"json"> = {
          headers: {
            "Accept-Language": "en-US",
          },
        };
        return this.call<IGetAllPostsResponse>(
          "GET",
          `${this.RESOURCE}/get-all`,
          undefined,
          fetchOptions
        );
      },
      asyncDataOptions
    );

    let errorApp: IErrorFetchData | null = null;
    let posts = reactive<IPost[]>([]);

    if (error.value) {
      errorApp = {
        code: "SERVER_INTERNAL_ERROR",
        message: "Error to processing request. Please try again.",
        statusCode: 500,
      };
      if (error.value && error.value.data) {
        errorApp.message = error.value.data.error.message;
        errorApp.code = error.value.data.error.code;
        errorApp.statusCode = error.value.data.error.statusCode;
      }
    } else {
      if (data.value?.success) {
        posts = reactive(data.value.result.data);
      }
    }

    return {
      posts,
      data,
      pending,
      error: errorApp,
      refresh,
      clear,
      completeError: error,
    };
  }

  async getPostBySlug(
    asyncDataOptions?: AsyncDataOptions<IGetPostBySlugResponse>,
    slug?: string
  ) {
    const { data, pending, error, refresh, clear } = await useAsyncData<
      IGetPostBySlugResponse,
      IErrorFetchingData
    >(
      "post",
      () => {
        const fetchOptions: FetchOptions<"json"> = {
          headers: {
            "Accept-Language": "en-US",
          },
        };
        return this.call<IGetPostBySlugResponse>(
          "GET",
          `${this.RESOURCE}/get-by-slug/${slug}`,
          undefined,
          fetchOptions
        );
      },
      asyncDataOptions
    );

    let errorApp: IErrorFetchData | null = null;
    let post = ref<IPost | null>(null);

    if (error.value) {
      errorApp = {
        code: "SERVER_INTERNAL_ERROR",
        message: "Error to processing request. Please try again.",
        statusCode: 500,
      };
      if (error.value && error.value.data) {
        errorApp.message = error.value.data.error.message;
        errorApp.code = error.value.data.error.code;
        errorApp.statusCode = error.value.data.error.statusCode;
      }
    } else {
      if (data.value?.success) {
        post = ref(data.value.result.data);
      }
    }

    return {
      post,
      data,
      pending,
      error: errorApp,
      refresh,
      clear,
      completeError: error,
    };
  }
}

export default PostGetModule;
