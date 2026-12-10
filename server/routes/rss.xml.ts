import type { IPostWithTotals } from "~/types/composables/IFetchPost";
import { metadata } from "~/utils/metadata/metadata";

const FEED_POSTS = 50;
const CACHE_SECONDS = 60 * 60;

// Characters that XML does not accept, and the ones with a special meaning
const escapeXml = (text: string): string =>
  text
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toRssDate = (date: string): string => new Date(date).toUTCString();

// RSS feed with the latest public posts
export default defineCachedEventHandler(
  async (event) => {
    const { public: config } = useRuntimeConfig(event);
    const { title, description } = metadata.tags;

    let posts: IPostWithTotals[];
    try {
      const response = await $fetch<{ result: { data: IPostWithTotals[] } }>(
        "/posts/get-all-public",
        {
          baseURL: config.apiBaseUrl as string,
          query: { limit: FEED_POSTS },
        }
      );
      posts = response.result.data;
    } catch {
      // The error is not cached, so the next request tries again
      throw createError({
        statusCode: 502,
        statusMessage: "The feed could not be generated",
      });
    }

    // Same address that nuxt.config.ts gives to the sitemap and the canonical links
    const siteUrl = (
      process.env.BASE_APP_URL || getRequestURL(event).origin
    ).replace(/\/$/, "");

    const items = posts
      .map((post) => {
        const link = `${siteUrl}/blog/${post.slug}/`;
        const categories = (post.tags ?? [])
          .map((tag) => `      <category>${escapeXml(tag)}</category>`)
          .join("\n");

        return [
          "    <item>",
          `      <title>${escapeXml(post.title)}</title>`,
          `      <link>${escapeXml(link)}</link>`,
          `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
          `      <pubDate>${toRssDate(post.createdAt)}</pubDate>`,
          `      <description>${escapeXml(post.metadataDescription.replace(/\s+/g, " ").trim())}</description>`,
          categories,
          "    </item>",
        ]
          .filter(Boolean)
          .join("\n");
      })
      .join("\n");

    const lastBuildDate = toRssDate(
      posts[0]?.updatedAt ?? posts[0]?.createdAt ?? new Date().toISOString()
    );

    setResponseHeader(event, "Content-Type", "application/rss+xml; charset=utf-8");

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(siteUrl)}/</link>
    <description>${escapeXml(description)}</description>
    <language>${metadata.settings.lang}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(siteUrl)}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  },
  { maxAge: CACHE_SECONDS }
);
