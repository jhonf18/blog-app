export interface IErrorFetchData {
  code: string;
  message: string;
  statusCode: number;
}

export type HTTPMethod = "DELETE" | "GET" | "POST" | "PUT" | "PATCH";
