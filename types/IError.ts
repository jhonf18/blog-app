interface ErrorObject {
  code: string;
  message: string;
  statusCode: number;
}

export interface IErrorFetchingData {
  error: ErrorObject;
  success: boolean;
}

export interface IErrorFetchData extends ErrorObject {}
