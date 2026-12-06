import type { Metadata } from "next";
import { allWork } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorkCard } from "@/components/work/WorkCard";
import { EmptyState } from "@/components/blog/PostList";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Ventures and projects by Sulaiman Ameer Khan: technical lead at EarnTask, delivery at InSpace Web, co-founder of QuickGem Solutions, and more.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Container className="py-12 sm:py-20">
      <PageHeader eyebrow="Work" title="Ventures and projects">
        <p>
          Products I lead, build or co-founded, from web platforms to mobile apps. Each one has a
          short write-up of what I did and what I learned.
        </p>
      </PageHeader>

      {allWork.length > 0 ? (
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {allWork.map((w) => (
            <li key={w.slug}>
              <WorkCard work={w} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12">
          <EmptyState>Case studies are on their way.</EmptyState>
        </div>
      )}
    </Container>
  );
}
