export interface IUserInput {
  name: string;
  email: string;
  password: string;
}

interface ErrorObject {
  code: string;
  message: string;
  statusCode: number;
}

export interface IError {
  error: ErrorObject;
  success: boolean;
}
