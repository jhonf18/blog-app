// 3rd's
import type { FetchOptions } from "ofetch";
import type { AsyncDataOptions } from "#app";

// locals
import FetchFactory from "../factory";
import type { IError, IUserInput } from "./types";
import type { IErrorFetchData } from "~/types/IError";

type IUser = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  editor: boolean;
};

type IUserResponse = {
  success: boolean;
  result: { data: { user: IUser; token: string }; status_code: number };
};

class AuthModule extends FetchFactory {
  private RESOURCE = "/auth";

  /**
   * Return the products as array
   * @param asyncDataOptions options for `useAsyncData`
   * @param params the query params
   * @returns
   */
  async registerUser(
    asyncDataOptions?: AsyncDataOptions<IUserResponse>,
    params?: IUserInput
  ) {
    const { data, pending, error, refresh, clear } = await useAsyncData<
      IUserResponse,
      IError
    >(
      "user",
      () => {
        const fetchOptions: FetchOptions<"json"> = {
          headers: {
            "Accept-Language": "en-US",
          },
        };
        return this.call<IUserResponse>(
          "POST",
          `${this.RESOURCE}/create`,
          params, // body
          fetchOptions
        );
      },
      asyncDataOptions
    );

    let errorApp: IErrorFetchData | null = null;

    if (error) {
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
    }

    return {
      data,
      pending,
      error: errorApp,
      refresh,
      clear,
      completeError: error,
    };
  }
}

export default AuthModule;
