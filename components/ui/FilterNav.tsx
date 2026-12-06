import Link from "next/link";

export type FilterItem = { label: string; href: string; count?: number };

/**
 * Filters as links to statically generated pages, so they work without
 * JavaScript and every filtered view has its own URL.
 */
export function FilterNav({
  label,
  items,
  current,
}: {
  label: string;
  items: FilterItem[];
  current: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = item.href === current;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-fg aria-[current]:border-fg aria-[current]:bg-fg aria-[current]:text-bg"
              >
                {item.label}
                {item.count !== undefined ? (
                  <span className="font-mono text-xs opacity-70">{item.count}</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
