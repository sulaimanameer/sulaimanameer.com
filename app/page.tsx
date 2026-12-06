import type { Metadata } from "next";
import { allExpeditions, allWork, posts } from "@/lib/content";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { personSchema, websiteSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/PageHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Hero } from "@/components/home/Hero";
import { WorkCard } from "@/components/work/WorkCard";
import { ExpeditionCard } from "@/components/expeditions/ExpeditionCard";
import { PostList } from "@/components/blog/PostList";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

export default function Home() {
  const featuredWork = allWork.slice(0, 3);
  const expeditions = allExpeditions.slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <JsonLd schemas={[websiteSchema(), personSchema()]} />
      <Hero />

      <Container className="flex flex-col gap-20 sm:gap-24">
        {featuredWork.length > 0 ? (
          <section aria-labelledby="work-heading">
            <SectionHeading
              id="work-heading"
              title="Selected work"
              action={<ArrowLink href="/work">All work</ArrowLink>}
            />
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredWork.map((w) => (
                <li key={w.slug}>
                  <WorkCard work={w} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {expeditions.length > 0 ? (
          <section aria-labelledby="expeditions-heading">
            <SectionHeading
              id="expeditions-heading"
              title="From the mountains"
              action={<ArrowLink href="/expeditions">All expeditions</ArrowLink>}
            />
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {expeditions.map((e) => (
                <li key={e.slug}>
                  <ExpeditionCard expedition={e} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {latestPosts.length > 0 ? (
          <section aria-labelledby="posts-heading">
            <SectionHeading
              id="posts-heading"
              title="Latest writing"
              action={<ArrowLink href="/blog">All posts</ArrowLink>}
            />
            <PostList posts={latestPosts} headingLevel="h3" />
          </section>
        ) : null}
      </Container>
    </>
  );
}
