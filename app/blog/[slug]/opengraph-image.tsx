import { getPost, posts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Blog post by Sulaiman Ameer Khan";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return renderOgImage({
    eyebrow: post ? `Blog · ${formatDate(post.date)}` : "Blog",
    title: post?.title ?? "Blog",
  });
}
