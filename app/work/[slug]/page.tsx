import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allWork, getWork } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/PageHeader";
import { Chip } from "@/components/ui/Tag";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { MDXContent } from "@/components/mdx/MDXContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return allWork.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  return pageMetadata({
    title: `${work.title}: ${work.role}`,
    description: work.summary,
    path: work.url,
  });
}

export default async function WorkDetailPage({ params }: PageProps<"/work/[slug]">) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: work.title, href: work.url },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd schemas={[breadcrumbSchema(crumbs)]} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-8 max-w-3xl">
        <Eyebrow>
          {work.role} · {work.period}
        </Eyebrow>
        <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
          {work.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{work.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {work.stack.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
              {work.stack.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          ) : null}
          {work.website ? (
            <a
              href={work.website}
              rel="noopener"
              className="text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Visit {new URL(work.website).hostname} ↗
            </a>
          ) : null}
        </div>
      </header>

      <MDXContent code={work.body} className="mt-12" />

      <div className="mt-16">
        <ArrowLink href="/work">All work</ArrowLink>
      </div>
    </Container>
  );
}
