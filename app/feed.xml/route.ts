import { allExpeditions, expeditionTypes, posts } from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";
import { site } from "@/lib/site";
import { byDateDesc } from "@/lib/utils";

export const dynamic = "force-static";

const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const rfc822 = (iso: string) => new Date(iso).toUTCString();

type FeedItem = {
  title: string;
  description: string;
  url: string;
  date: string;
  categories: string[];
};

/** RSS 2.0 feed of blog posts and expedition reports (planned trips excluded). */
export function GET() {
  const items: FeedItem[] = [
    ...posts.map((p) => ({
      title: p.title,
      description: p.description,
      url: p.url,
      date: p.date,
      categories: ["Blog", ...p.tags],
    })),
    ...allExpeditions
      .filter((e) => e.result !== "planned")
      .map((e) => ({
        title: e.title,
        description: e.description,
        url: e.url,
        date: e.date,
        categories: ["Expeditions", expeditionTypes[e.type].label],
      })),
  ].sort(byDateDesc);

  const feedUrl = absoluteUrl("/feed.xml");
  const lastBuild = items[0]?.date;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${site.url}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en</language>
    <managingEditor>${site.email} (${escapeXml(site.name)})</managingEditor>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    ${lastBuild ? `<lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>` : ""}
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${absoluteUrl(item.url)}</link>
      <guid isPermaLink="true">${absoluteUrl(item.url)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${rfc822(item.date)}</pubDate>
${item.categories.map((c) => `      <category>${escapeXml(c)}</category>`).join("\n")}
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
