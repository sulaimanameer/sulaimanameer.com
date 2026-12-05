import type { ReactNode } from "react";

const variants = {
  note: {
    label: "Note",
    className: "border-accent/40 bg-accent/[0.06]",
    icon: <path d="M12 8h.01M11 12h1v4h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />,
  },
  tip: {
    label: "Tip",
    className:
      "border-emerald-700/35 bg-emerald-700/[0.06] dark:border-emerald-400/35 dark:bg-emerald-400/[0.06]",
    icon: (
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.9 1 1 1.6l.1.5h4.8l.1-.5c.1-.6.5-1.2 1-1.6A6 6 0 0 0 12 3Z" />
    ),
  },
  warning: {
    label: "Warning",
    className:
      "border-amber-700/40 bg-amber-600/[0.07] dark:border-amber-400/40 dark:bg-amber-400/[0.06]",
    icon: (
      <path d="M12 9v4M12 17h.01M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    ),
  },
} as const;

export type CalloutType = keyof typeof variants;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const v = variants[type] ?? variants.note;
  return (
    <aside
      aria-label={title ?? v.label}
      className={`not-prose my-8 flex gap-3 rounded-xl border px-5 py-4 text-[0.9375rem] leading-relaxed ${v.className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="mt-0.5 size-5 shrink-0 text-muted"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {v.icon}
      </svg>
      <div className="min-w-0 text-fg [&_a]:text-accent [&_a]:underline [&_code]:font-mono [&_code]:text-[0.875em] [&>p+p]:mt-3">
        {title ? <p className="mb-1 font-semibold">{title}</p> : null}
        {children}
      </div>
    </aside>
  );
}
