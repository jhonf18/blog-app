// TODO: Write tag types
export type ICreatePostInput = {
  title: string;
  content: string;
  ogImage: string;
  metadata: string;
  slug: string;
};

export type IPost = {
  id: string;
  title: string;
  visible: boolean;
  ogImage: string;
  content: string;
  slug: string;
  metadata: string;
  createdAt: string;
};

export type ICreatePostResponse = {
  success: boolean;
  result: { data: IPost; status_code: number };
};

export type IGetAllPostsResponse = {
  success: boolean;
  result: { data: IPost[]; status_code: number };
};

export type IGetPostBySlugResponse = {
  success: boolean;
  result: { data: IPost; status_code: number };
};
