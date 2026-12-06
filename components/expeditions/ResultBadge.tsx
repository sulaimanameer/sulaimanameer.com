import { expeditionResults, type ExpeditionResult } from "@/lib/content";

const styles: Record<ExpeditionResult, string> = {
  summit: "bg-accent text-bg",
  completed: "bg-accent text-bg",
  attempt: "border border-border bg-bg text-muted",
  planned: "border border-dashed border-accent bg-bg text-accent",
};

export function ResultBadge({ result }: { result: ExpeditionResult }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-wider uppercase ${styles[result]}`}
    >
      {expeditionResults[result]}
    </span>
  );
}
