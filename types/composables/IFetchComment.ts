export type ICommentUser = {
  id: string;
  name: string;
  avatar: string;
  hasAvatar: boolean;
};

export type IComment = {
  id: string;
  content: string;
  user: ICommentUser;
  // Id of the parent comment. Root comments have no parent
  parent?: string;
  createdAt?: string;
};

// Shape returned by the server. The parent can be an id or the whole object
export type IRawComment = Omit<IComment, "parent" | "user"> & {
  user: ICommentUser & Record<string, unknown>;
  parent?: string | { id: string } | null;
};
