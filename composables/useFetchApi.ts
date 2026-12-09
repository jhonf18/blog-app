// TODO: Write the implementation completely, gives the type of the succesfull data

import type {
  HTTPMethod,
  IPagination,
} from "~/types/composables/IFetchApi";
import type { IErrorFetchData } from "~/types/IError";

export const useApiFetch = () => {
  const config = useRuntimeConfig();
  const { getToken } = useAuth();
  const event = useRequestEvent();

  const execute = async <T>(
    method: HTTPMethod,
    url: string,
    opts = {},
    publicRequest = false
  ): Promise<{
    data: T | null;
    pagination: IPagination | null;
    error: IErrorFetchData | null;
    completeError: any | null;
    loading: Ref<boolean>;
  }> => {
    const loading = ref(true);

    let response: {
      data: T | null;
      pagination: IPagination | null;
      error: IErrorFetchData | null;
      completeError: any | null;
      loading: Ref<boolean>;
    } = {
      data: null,
      pagination: null,
      error: null,
      completeError: null,
      loading,
    };

    try {
      let token;

      if (import.meta.client) {
        token = publicRequest ? "" : await getToken.value?.();
      } else if (import.meta.server) {
        token = publicRequest ? "" : await event?.context.auth().getToken();
      }

      const fetchOptions = {
        method,
        baseURL: config.public.apiBaseUrl as string,
        ...opts,
        headers: {
          Authorization: `Bearer ${token}`,
          "Accept-Language": "en-US",
          "Content-Type": "application/json",
          ...(opts as any).headers,
        },
      };

      const data = await $fetch<{
        success: boolean;
        result: { data: T; status_code: number; pagination?: IPagination };
      }>(url, fetchOptions);

      response.data = data.result.data;
      response.pagination = data.result.pagination ?? null;
    } catch (error: any) {
      let errorApp: IErrorFetchData = {
        code: "SERVER_INTERNAL_ERROR",
        message: "Error to processing request. Please try again.",
        statusCode: 500,
      };
      if (error?.data) {
        errorApp.message = error.data.error?.message || errorApp.message;
        errorApp.code = error.data.error?.code || errorApp.code;
        errorApp.statusCode =
          error.data.error?.statusCode || errorApp.statusCode;
      }
      response.error = errorApp;
      response.completeError = error;
    } finally {
      loading.value = false;
    }

    return response;
  };

  return { execute };
};
