export type IUserInput = {
  name: string;
  email: string;
  password: string;
};

// Response types

type IUser = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  editor: boolean;
};

export type IUserResponse = {
  success: boolean;
  result: { data: { user: IUser; token: string }; status_code: number };
};
