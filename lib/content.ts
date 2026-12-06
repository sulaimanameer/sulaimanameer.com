import {
  blog,
  expeditions,
  now,
  work,
  type Expedition,
  type Now,
  type Post,
  type Work,
} from "#site/content";
import { byDateDesc } from "./utils";

export type { Expedition, Now, Post, Work };
export type ExpeditionType = Expedition["type"];
export type ExpeditionResult = Expedition["result"];

/** Blog posts, newest first. Drafts are already removed outside `next dev`. */
export const posts: Post[] = [...blog].sort(byDateDesc);

/** Expeditions with planned ones pinned to the top, then newest first. */
export const allExpeditions: Expedition[] = [...expeditions].sort((a, b) => {
  const pinned = Number(b.result === "planned") - Number(a.result === "planned");
  return pinned || byDateDesc(a, b);
});

/** Work entries in their configured order. */
export const allWork: Work[] = [...work].sort((a, b) => a.order - b.order);

/** The /now page. */
export const nowPage: Now = now;

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getExpedition = (slug: string) => allExpeditions.find((e) => e.slug === slug);
export const getWork = (slug: string) => allWork.find((w) => w.slug === slug);

/** Every tag used by a post, alphabetically. */
export const allTags: string[] = [...new Set(posts.flatMap((p) => p.tags))].sort();
export const getPostsByTag = (tag: string) => posts.filter((p) => p.tags.includes(tag));

export const expeditionTypes = {
  climb: { label: "Climb", plural: "Climbs" },
  trek: { label: "Trek", plural: "Treks" },
  race: { label: "Race", plural: "Races" },
} as const satisfies Record<ExpeditionType, { label: string; plural: string }>;

export const expeditionResults = {
  summit: "Summit",
  attempt: "Attempt",
  completed: "Completed",
  planned: "Planned",
} as const satisfies Record<ExpeditionResult, string>;

/** Expedition types that have at least one entry, in a fixed order. */
export const usedExpeditionTypes: ExpeditionType[] = (
  Object.keys(expeditionTypes) as ExpeditionType[]
).filter((t) => allExpeditions.some((e) => e.type === t));

export const getExpeditionsByType = (type: ExpeditionType) =>
  allExpeditions.filter((e) => e.type === type);

export const isExpeditionType = (value: string): value is ExpeditionType =>
  value in expeditionTypes;

/** Oldest first, for the About page timeline. */
export const expeditionTimeline: Expedition[] = [...expeditions].sort((a, b) => byDateDesc(b, a));
