import { expeditionResults, expeditionTypes, type Expedition } from "@/lib/content";
import { formatAltitude, formatMonthYear } from "@/lib/utils";

/** Key facts for a trip report: altitude, region, date, duration, result. */
export function StatsBox({ expedition }: { expedition: Expedition }) {
  const { altitude, peak, region, date, duration, result, type } = expedition;

  const stats = [
    altitude ? { label: "Altitude", value: formatAltitude(altitude), big: true } : null,
    peak ? { label: "Peak", value: peak } : null,
    { label: "Region", value: region },
    { label: result === "planned" ? "Planned" : "Date", value: formatMonthYear(date) },
    duration ? { label: "Duration", value: duration } : null,
    { label: "Type", value: expeditionTypes[type].label },
    { label: "Result", value: expeditionResults[result] },
  ].filter((s) => s !== null);

  return (
    <section aria-label="Expedition stats" className="rounded-2xl border border-border bg-surface">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 p-5 sm:grid-cols-3 sm:p-6">
        {stats.map((s) => (
          <div key={s.label} className="min-w-0">
            <dt className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
              {s.label}
            </dt>
            <dd
              className={
                s.big
                  ? "mt-1 font-serif text-3xl font-medium tracking-tight tabular-nums"
                  : "mt-1 text-[0.9375rem] font-medium"
              }
            >
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
