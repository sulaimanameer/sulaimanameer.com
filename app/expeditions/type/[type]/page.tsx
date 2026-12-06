import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { expeditionTypes, isExpeditionType, usedExpeditionTypes } from "@/lib/content";
import { ExpeditionsListing } from "@/components/expeditions/ExpeditionsListing";

export const dynamicParams = false;

export function generateStaticParams() {
  return usedExpeditionTypes.map((type) => ({ type }));
}

const descriptions = {
  climb:
    "Peaks climbed and attempted by Sulaiman Ameer Khan in northern Pakistan, with route notes, conditions, gear and photos from each trip.",
  trek: "Treks by Sulaiman Ameer Khan to base camps and high meadows in northern Pakistan, with routes, distances, campsites and practical notes.",
  race: "Road and trail races run by Sulaiman Ameer Khan, including the Madinah and Islamabad half marathons, with training notes and results.",
} as const;

export async function generateMetadata({
  params,
}: PageProps<"/expeditions/type/[type]">): Promise<Metadata> {
  const { type } = await params;
  if (!isExpeditionType(type)) return {};
  return pageMetadata({
    title: `${expeditionTypes[type].plural} · Expeditions`,
    description: descriptions[type],
    path: `/expeditions/type/${type}`,
  });
}

export default async function ExpeditionTypePage({
  params,
}: PageProps<"/expeditions/type/[type]">) {
  const { type } = await params;
  if (!isExpeditionType(type)) notFound();
  return <ExpeditionsListing type={type} />;
}
