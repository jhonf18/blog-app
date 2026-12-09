import type { IPost } from "~/types/composables/IFetchPost";
import { metadata } from "./metadata";

// Structured data of a post for the search engines, ready to be written inside a script tag
export const articleJsonLd = (post: IPost, url: string): string => {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metadataDescription,
    image: [post.ogImage],
    datePublished: post.createdAt,
    dateModified: post.updatedAt ?? post.createdAt,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: metadata.tags.author },
    mainEntityOfPage: url,
  };

  // "<" is escaped so a text of the post cannot close the script tag
  return JSON.stringify(data).replace(/</g, "\\u003c");
};
