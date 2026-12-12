interface ErrorObject {
  code: string;
  message: string;
  statusCode: number;
}

export interface IErrorFetchData extends ErrorObject {}
