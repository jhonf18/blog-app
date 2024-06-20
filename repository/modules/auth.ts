// 3rd's
import type { FetchOptions } from "ofetch";
import type { AsyncDataOptions } from "#app";

// locals
import FetchFactory from "../factory";
import type { IError, IUserInput } from "./types";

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
    return useAsyncData<IUserResponse, IError>(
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
  }
}

export default AuthModule;
