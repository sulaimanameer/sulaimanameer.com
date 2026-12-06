import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/components/seo/schemas";
import { formatDate, formatReadingTime } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TagLink } from "@/components/ui/Tag";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { AuthorNote } from "@/components/ui/AuthorNote";
import { MDXContent } from "@/components/mdx/MDXContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: post.url,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated,
    tags: post.tags,
    ownImage: true,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { title, description, date, updated, tags, cover, coverAlt, metadata, body, url } = post;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: title, href: url },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd schemas={[blogPostingSchema(post), breadcrumbSchema(crumbs)]} />
      <Breadcrumbs items={crumbs} />

      <article className="mt-8">
        <header className="max-w-3xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wide text-muted">
            <time dateTime={date.slice(0, 10)}>{formatDate(date)}</time>
            <span aria-hidden="true">·</span>
            <span>{formatReadingTime(metadata.readingTime)}</span>
            {updated ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={updated.slice(0, 10)}>{formatDate(updated)}</time>
                </span>
              </>
            ) : null}
            {post.draft ? (
              <span className="rounded bg-accent px-1.5 py-0.5 text-bg">DRAFT</span>
            ) : null}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>
          {tags.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <TagLink key={tag} tag={tag} />
              ))}
            </div>
          ) : null}
        </header>

        {cover ? (
          <Image
            src={cover.src}
            alt={coverAlt ?? title}
            width={cover.width}
            height={cover.height}
            priority
            sizes="(min-width: 1024px) 48rem, calc(100vw - 2rem)"
            className="mt-10 w-full max-w-3xl rounded-2xl"
          />
        ) : null}

        <MDXContent code={body} className="mt-12" />

        <div className="max-w-2xl">
          <AuthorNote />
          <div className="mt-10">
            <ArrowLink href="/blog">All posts</ArrowLink>
          </div>
        </div>
      </article>
    </Container>
  );
}
