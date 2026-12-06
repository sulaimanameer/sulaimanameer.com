import {
  allExpeditions,
  expeditionTypes,
  getExpeditionsByType,
  usedExpeditionTypes,
  type ExpeditionType,
} from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/PageHeader";
import { FilterNav } from "@/components/ui/FilterNav";
import { EmptyState } from "@/components/blog/PostList";
import { ExpeditionCard } from "./ExpeditionCard";

/** Shared by /expeditions and /expeditions/type/[type]. */
export function ExpeditionsListing({ type }: { type?: ExpeditionType }) {
  const items = type ? getExpeditionsByType(type) : allExpeditions;
  const upcoming = items.filter((e) => e.result === "planned");
  const past = items.filter((e) => e.result !== "planned");
  const current = type ? `/expeditions/type/${type}` : "/expeditions";

  const filters = [
    { label: "All", href: "/expeditions", count: allExpeditions.length },
    ...usedExpeditionTypes.map((t) => ({
      label: expeditionTypes[t].plural,
      href: `/expeditions/type/${t}`,
      count: getExpeditionsByType(t).length,
    })),
  ];

  return (
    <Container className="py-12 sm:py-20">
      <PageHeader
        eyebrow="Expeditions"
        title={type ? expeditionTypes[type].plural : "Climbs, treks and races"}
      >
        <p>
          Trip reports from the mountains of northern Pakistan and beyond: routes, conditions, gear
          and the mistakes worth learning from. Altitudes are summit heights.
        </p>
      </PageHeader>

      <div className="mt-10">
        <FilterNav label="Filter expeditions by type" items={filters} current={current} />
      </div>

      {upcoming.length > 0 ? (
        <section aria-labelledby="upcoming-heading" className="mt-12">
          <SectionHeading id="upcoming-heading" title="Upcoming" />
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e, i) => (
              <li key={e.slug}>
                <ExpeditionCard expedition={e} priority={i === 0} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="reports-heading" className="mt-12">
        <SectionHeading id="reports-heading" title="Trip reports" />
        {past.length > 0 ? (
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((e, i) => (
              <li key={e.slug}>
                <ExpeditionCard expedition={e} priority={upcoming.length === 0 && i === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8">
            <EmptyState>Reports are on their way.</EmptyState>
          </div>
        )}
      </section>
    </Container>
  );
}
