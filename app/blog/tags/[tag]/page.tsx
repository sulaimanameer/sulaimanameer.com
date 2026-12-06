import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { allTags, getPostsByTag } from "@/lib/content";
import { BlogListing } from "@/components/blog/BlogListing";

export const dynamicParams = false;

export function generateStaticParams() {
  return allTags.map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/tags/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  const count = getPostsByTag(tag).length;
  return pageMetadata({
    title: `#${tag} · Blog`,
    description: `${count} ${count === 1 ? "post" : "posts"} by Sulaiman Ameer Khan tagged #${tag}: engineering notes, lessons from building products, and related writing.`,
    path: `/blog/tags/${tag}`,
  });
}

export default async function TagPage({ params }: PageProps<"/blog/tags/[tag]">) {
  const { tag } = await params;
  if (!allTags.includes(tag)) notFound();
  return <BlogListing tag={tag} />;
}
