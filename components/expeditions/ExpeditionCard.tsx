import Image from "next/image";
import Link from "next/link";
import { expeditionTypes, type Expedition } from "@/lib/content";
import { formatAltitude, formatMonthYear, keepUnits } from "@/lib/utils";
import { RidgeLine } from "@/components/ui/RidgeLine";
import { ResultBadge } from "./ResultBadge";

/** Altitude is the headline; races without one show their type instead. */
function Headline({ expedition }: { expedition: Expedition }) {
  return (
    <p className="font-serif text-3xl leading-none font-medium tracking-tight tabular-nums">
      {expedition.altitude
        ? formatAltitude(expedition.altitude)
        : expeditionTypes[expedition.type].label}
    </p>
  );
}

export function ExpeditionCard({
  expedition,
  headingLevel: Heading = "h3",
  priority = false,
}: {
  expedition: Expedition;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}) {
  const { title, cover, region, date, result, url } = expedition;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
        {cover ? (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <RidgeLine className="absolute inset-x-0 bottom-0 h-1/2! text-border" />
        )}
        <div className="absolute top-3 left-3">
          <ResultBadge result={result} />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Headline expedition={expedition} />
        <p className="font-mono text-xs tracking-wider text-muted uppercase">{region}</p>
        <Heading className="text-base leading-snug font-medium text-fg">
          <Link
            href={url}
            className="group-hover:text-accent after:absolute after:inset-0 after:rounded-xl"
          >
            {keepUnits(title)}
          </Link>
        </Heading>
        <p className="text-sm text-muted">
          <time dateTime={date.slice(0, 10)}>{formatMonthYear(date)}</time>
        </p>
      </div>
    </article>
  );
}
