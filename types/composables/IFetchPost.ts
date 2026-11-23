export type ICreatePostInput = {
  title: string;
  content: string;
  ogImage: string;
  metadataDescription: string;
  slug: string;
  tags: string[];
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
  createdAt: string;
  updatedAt?: string;
};
