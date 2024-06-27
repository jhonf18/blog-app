import type { AsyncDataOptions } from "#app";
import type { FetchOptions } from "ofetch";
import FetchFactory from "../factory";
import type {
  ICreatePostInput,
  ICreatePostResponse,
  IPost,
} from "./types/post";
import type { IErrorFetchData, IErrorFetchingData } from "~/types/IError";

class PostCreateModule extends FetchFactory {
  private RESOURCE = "/posts";

  async createPost(
    asyncDataOptions?: AsyncDataOptions<ICreatePostResponse>,
    params?: ICreatePostInput
  ) {
    const { data, pending, error, refresh, clear } = await useAsyncData<
      ICreatePostResponse,
      IErrorFetchingData
    >(
      "post",
      () => {
        const fetchOptions: FetchOptions<"json"> = {
          headers: {
            "Accept-Language": "en-US",
          },
        };
        return this.call<ICreatePostResponse>(
          "POST",
          `${this.RESOURCE}/create`,
          params,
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

export default PostCreateModule;
