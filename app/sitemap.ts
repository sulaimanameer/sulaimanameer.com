import type { MetadataRoute } from "next";
import {
  allExpeditions,
  allTags,
  allWork,
  nowPage,
  posts,
  usedExpeditionTypes,
  getExpeditionsByType,
  getPostsByTag,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

type Dated = { date: string; updated?: string };

const lastMod = (e: Dated) => e.updated ?? e.date;

/** Most recent modification across entries, or undefined when there are none. */
function newest(entries: Dated[]): string | undefined {
  return entries.map(lastMod).sort().at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [...posts, ...allExpeditions];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: newest(all), priority: 1 },
    { url: absoluteUrl("/about"), priority: 0.9 },
    { url: absoluteUrl("/work"), priority: 0.7 },
    { url: absoluteUrl("/expeditions"), lastModified: newest(allExpeditions), priority: 0.8 },
    { url: absoluteUrl("/blog"), lastModified: newest(posts), priority: 0.8 },
    { url: absoluteUrl("/now"), lastModified: nowPage.updated, priority: 0.4 },
  ];

  const workRoutes = allWork.map((w) => ({ url: absoluteUrl(w.url), priority: 0.6 }));

  const expeditionRoutes = allExpeditions.map((e) => ({
    url: absoluteUrl(e.url),
    lastModified: lastMod(e),
    priority: 0.7,
  }));

  const postRoutes = posts.map((p) => ({
    url: absoluteUrl(p.url),
    lastModified: lastMod(p),
    priority: 0.7,
  }));

  const typeRoutes = usedExpeditionTypes.map((t) => ({
    url: absoluteUrl(`/expeditions/type/${t}`),
    lastModified: newest(getExpeditionsByType(t)),
    priority: 0.4,
  }));

  const tagRoutes = allTags.map((t) => ({
    url: absoluteUrl(`/blog/tags/${t}`),
    lastModified: newest(getPostsByTag(t)),
    priority: 0.3,
  }));

  return [
    ...staticRoutes,
    ...workRoutes,
    ...expeditionRoutes,
    ...postRoutes,
    ...typeRoutes,
    ...tagRoutes,
  ];
}
