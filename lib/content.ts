import { blog, expeditions, work, type Expedition, type Post, type Work } from "#site/content";
import { byDateDesc } from "./utils";

export type { Expedition, Post, Work };

/** Blog posts, newest first. Drafts are already removed outside `next dev`. */
export const posts: Post[] = [...blog].sort(byDateDesc);

/** Expeditions with planned ones pinned to the top, then newest first. */
export const allExpeditions: Expedition[] = [...expeditions].sort((a, b) => {
  const pinned = Number(b.result === "planned") - Number(a.result === "planned");
  return pinned || byDateDesc(a, b);
});

/** Work entries in their configured order. */
export const allWork: Work[] = [...work].sort((a, b) => a.order - b.order);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getExpedition = (slug: string) => allExpeditions.find((e) => e.slug === slug);
export const getWork = (slug: string) => allWork.find((w) => w.slug === slug);

/** Every tag used by a post, alphabetically. */
export const allTags: string[] = [...new Set(posts.flatMap((p) => p.tags))].sort();
