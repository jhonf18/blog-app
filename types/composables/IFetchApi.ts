export interface IErrorFetchData {
  code: string;
  message: string;
  statusCode: number;
}

export type HTTPMethod = "DELETE" | "GET" | "POST" | "PUT" | "PATCH";

// Only sent by the server when the request has `page` or `limit`
export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
