import Link from "next/link";
import type { Work } from "@/lib/content";
import { Chip } from "@/components/ui/Tag";

export function WorkCard({
  work,
  headingLevel: Heading = "h3",
}: {
  work: Work;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border p-6 transition-colors hover:border-accent/60 hover:bg-surface/60">
      <p className="font-mono text-xs tracking-wider text-muted uppercase">
        {work.role} · {work.period}
      </p>
      <Heading className="mt-3 font-serif text-2xl font-medium tracking-tight">
        <Link
          href={work.url}
          className="group-hover:text-accent after:absolute after:inset-0 after:rounded-2xl"
        >
          {work.title}
        </Link>
      </Heading>
      <p className="mt-2 leading-relaxed text-pretty text-muted">{work.summary}</p>
      {work.stack.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Stack">
          {work.stack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
