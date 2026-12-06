import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { allExpeditions, expeditionTypes, getExpedition } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/components/seo/schemas";
import { formatMonthYear, keepUnits } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/PageHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { AuthorNote } from "@/components/ui/AuthorNote";
import { MDXContent } from "@/components/mdx/MDXContent";
import { StatsBox } from "@/components/expeditions/StatsBox";

export const dynamicParams = false;

export function generateStaticParams() {
  return allExpeditions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/expeditions/[slug]">): Promise<Metadata> {
  const expedition = getExpedition((await params).slug);
  if (!expedition) return {};
  return pageMetadata({
    title: expedition.title,
    description: expedition.description,
    path: expedition.url,
    type: "article",
    publishedTime: expedition.date,
    modifiedTime: expedition.updated,
    tags: [expeditionTypes[expedition.type].label, expedition.region],
    ownImage: true,
  });
}

export default async function ExpeditionPage({ params }: PageProps<"/expeditions/[slug]">) {
  const expedition = getExpedition((await params).slug);
  if (!expedition) notFound();

  const { title, description, cover, coverAlt, type, date, body, url } = expedition;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Expeditions", href: "/expeditions" },
    { name: expedition.peak ?? title, href: url },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd schemas={[blogPostingSchema(expedition), breadcrumbSchema(crumbs)]} />
      <Breadcrumbs items={crumbs} />

      <article className="mt-8">
        <header className="max-w-3xl">
          <Eyebrow>
            {expeditionTypes[type].label} ·{" "}
            <time dateTime={date.slice(0, 10)}>{formatMonthYear(date)}</time>
          </Eyebrow>
          <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
            {keepUnits(title)}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>
        </header>

        <div className="mt-10 max-w-3xl">
          <StatsBox expedition={expedition} />
        </div>

        {cover ? (
          <Image
            src={cover.src}
            alt={coverAlt ?? title}
            width={cover.width}
            height={cover.height}
            priority
            sizes="(min-width: 1024px) 48rem, calc(100vw - 2rem)"
            className="mt-10 max-h-[80vh] w-full max-w-3xl rounded-2xl object-cover"
          />
        ) : null}

        <MDXContent code={body} className="mt-12" />

        <div className="max-w-2xl">
          <AuthorNote />
          <div className="mt-10">
            <ArrowLink href="/expeditions">All expeditions</ArrowLink>
          </div>
        </div>
      </article>
    </Container>
  );
}
