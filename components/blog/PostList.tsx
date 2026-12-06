import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDate, formatReadingTime } from "@/lib/utils";
import { TagLink } from "@/components/ui/Tag";

export function PostList({
  posts,
  headingLevel: Heading = "h2",
}: {
  posts: Post[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y divide-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <article className="group relative grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <p className="font-mono text-xs leading-7 text-muted">
              <time dateTime={post.date.slice(0, 10)}>{formatDate(post.date)}</time>
            </p>
            <div>
              <Heading className="font-serif text-2xl leading-snug font-medium tracking-tight">
                <Link
                  href={post.url}
                  className="group-hover:text-accent after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </Heading>
              <p className="mt-2 leading-relaxed text-pretty text-muted">{post.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                <span>{formatReadingTime(post.metadata.readingTime)}</span>
                {post.tags.map((tag) => (
                  <TagLink key={tag} tag={tag} />
                ))}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-border px-6 py-10 text-center text-muted">
      {children}
    </p>
  );
}
