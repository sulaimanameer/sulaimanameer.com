import { site } from "@/lib/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Default share image for every page without its own. */
export default function Image() {
  return renderOgImage({
    eyebrow: site.locations.map((l) => l.split(",")[0]).join(" · "),
    title: site.name,
    subtitle: "Software engineer & product manager. Mountaineer working toward 6,000 m.",
    withPortrait: true,
  });
}
