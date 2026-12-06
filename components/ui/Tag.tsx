import Link from "next/link";

/** A blog tag linking to its tag page. */
export function TagLink({ tag }: { tag: string }) {
  return (
    <Link
      href={`/blog/tags/${tag}`}
      className="relative z-10 rounded-md bg-surface px-2 py-0.5 font-mono text-xs text-muted transition-colors hover:text-accent"
    >
      #{tag}
    </Link>
  );
}

/** A non-interactive chip, e.g. a technology in a stack list. */
export function Chip({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
