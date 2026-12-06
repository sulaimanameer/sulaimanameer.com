import type { Metadata } from "next";
import { nowPage } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { MDXContent } from "@/components/mdx/MDXContent";

export const metadata: Metadata = pageMetadata({
  title: "Now",
  description:
    "What Sulaiman Ameer Khan is focused on right now: training for Falak Sar in 2027, races on the calendar, and the products he is building.",
  path: "/now",
  modifiedTime: nowPage.updated,
});

export default function NowPage() {
  return (
    <Container className="py-12 sm:py-20">
      <PageHeader eyebrow="Now" title="What I’m focused on">
        <p>
          A snapshot of this month, updated{" "}
          <time dateTime={nowPage.updated.slice(0, 10)}>{formatDate(nowPage.updated)}</time>.
        </p>
      </PageHeader>
      <MDXContent code={nowPage.body} className="mt-10" />
    </Container>
  );
}
