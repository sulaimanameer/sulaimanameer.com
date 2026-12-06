import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ExpeditionsListing } from "@/components/expeditions/ExpeditionsListing";

export const metadata: Metadata = pageMetadata({
  title: "Expeditions",
  description:
    "Climbs, treks and races by Sulaiman Ameer Khan: trip reports from Sukai Sar, Churko Peak, Nanga Parbat Base Camp and more, and the road to Falak Sar in 2027.",
  path: "/expeditions",
});

export default function ExpeditionsPage() {
  return <ExpeditionsListing />;
}
