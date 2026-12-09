export type ICreatePostInput = {
  title: string;
  content: string;
  ogImage: string;
  metadataDescription: string;
  slug: string;
  tags: string[];
  // Minutes. With null the server uses its default value
  readingTime?: number | null;
};

export type IPost = {
  id: string;
  title: string;
  visible: boolean;
  ogImage: string;
  content: string;
  slug: string;
  metadataDescription: string;
  tags: string[];
  // Minutes
  readingTime: number;
  createdAt: string;
  updatedAt?: string;
};

export type IPostCounters = {
  totalViews: number;
  totalShares: number;
};

// A post of a list. The lists come without the content and are the only ones with the totals
export type IPostWithTotals = Omit<IPost, "content"> &
  IPostCounters & {
    totalClaps: number;
    totalComments: number;
  };

// Filters and pagination of the posts lists
export type IPostsQuery = {
  search?: string;
  tag?: string;
  page?: number;
  limit?: number;
};
