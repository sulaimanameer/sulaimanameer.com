import { allExpeditions, expeditionTypes, getExpedition } from "@/lib/content";
import { formatAltitude, formatMonthYear } from "@/lib/utils";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Expedition report by Sulaiman Ameer Khan";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return allExpeditions.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = getExpedition((await params).slug);
  if (!e) return renderOgImage({ eyebrow: "Expeditions", title: "Expeditions" });

  const lead = e.altitude ? formatAltitude(e.altitude) : expeditionTypes[e.type].label;
  return renderOgImage({
    eyebrow: `${lead} · ${formatMonthYear(e.date)}`,
    title: e.title,
    subtitle: e.region,
  });
}
