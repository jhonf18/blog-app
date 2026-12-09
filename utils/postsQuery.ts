import type { LocationQuery } from "vue-router";
import type { IPostsQuery } from "~/types/composables/IFetchPost";

export const POSTS_PER_PAGE = 10;
// The server rejects longer filters
export const MAXIMUM_FILTER_LENGTH = 100;

// Reads the filters of the blog from the URL, ignoring the values that the API would reject
export const parsePostsQuery = (query: LocationQuery): IPostsQuery => {
  const toText = (value: LocationQuery[string]): string | undefined => {
    const text = Array.isArray(value) ? value[0] : value;

    return text?.trim().slice(0, MAXIMUM_FILTER_LENGTH) || undefined;
  };

  const page = Number(toText(query.page));

  return {
    search: toText(query.search),
    tag: toText(query.tag),
    page: Number.isSafeInteger(page * POSTS_PER_PAGE) && page > 0 ? page : 1,
  };
};

// Location of the blog list with the filters. The first page is not written in the URL
export const toBlogLocation = ({ search, tag, page }: IPostsQuery) => ({
  path: "/blog",
  query: {
    ...(search ? { search } : {}),
    ...(tag ? { tag } : {}),
    ...(page && page > 1 ? { page: String(page) } : {}),
  },
});
