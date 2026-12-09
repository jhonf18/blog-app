export type IClap = {
  id: string;
  // Clerk id of the user that clapped
  userId: string;
  postId: string;
  // Claps given by this user to the post (maximum 10 per user)
  totalClaps: number;
};

export type ICommentClap = IClap & {
  commentId: string;
};
