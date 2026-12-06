import { allTags, getPostsByTag, posts } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FilterNav } from "@/components/ui/FilterNav";
import { EmptyState, PostList } from "./PostList";

/** Shared by /blog and /blog/tags/[tag]. */
export function BlogListing({ tag }: { tag?: string }) {
  const items = tag ? getPostsByTag(tag) : posts;
  const current = tag ? `/blog/tags/${tag}` : "/blog";

  const filters = [
    { label: "All", href: "/blog", count: posts.length },
    ...allTags.map((t) => ({
      label: `#${t}`,
      href: `/blog/tags/${t}`,
      count: getPostsByTag(t).length,
    })),
  ];

  return (
    <Container className="py-12 sm:py-20">
      <PageHeader eyebrow="Blog" title={tag ? `Posts tagged #${tag}` : "Notes on building things"}>
        <p>
          Engineering lessons, product thinking and the occasional crossover with training for the
          mountains. Trip reports live under Expeditions.
        </p>
      </PageHeader>

      {allTags.length > 0 ? (
        <div className="mt-10">
          <FilterNav label="Filter posts by tag" items={filters} current={current} />
        </div>
      ) : null}

      <div className="mt-8">
        {items.length > 0 ? (
          <PostList posts={items} />
        ) : (
          <EmptyState>The first posts are on their way.</EmptyState>
        )}
      </div>
    </Container>
  );
}
