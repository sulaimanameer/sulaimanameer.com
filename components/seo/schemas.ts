import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/metadata";
import type { Expedition, Post } from "@/lib/content";

/*
 * JSON-LD builders (§5.2). Everything is derived from lib/site.ts, and every
 * schema refers to the same Person entity through its stable @id.
 */

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

type Schema = Record<string, unknown>;

const personRef = { "@id": PERSON_ID };

/** The full Person object. */
export function personSchema(): Schema {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: [...site.alternateNames],
    givenName: site.givenName,
    familyName: site.familyName,
    url: site.url,
    image: absoluteUrl(site.image),
    jobTitle: site.jobTitle,
    description: site.personDescription,
    email: `mailto:${site.email}`,
    homeLocation: site.locations.map((name) => ({ "@type": "Place", name })),
    nationality: { "@type": "Country", name: site.nationality },
    worksFor: site.worksFor.map((org) => ({
      "@type": "Organization",
      name: org.name,
      ...("url" in org ? { url: org.url } : {}),
    })),
    knowsAbout: [...site.knowsAbout],
    sameAs: Object.values(site.social),
  };
}

export function websiteSchema(): Schema {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    alternateName: [...site.alternateNames],
    description: site.description,
    inLanguage: "en",
    publisher: personRef,
    author: personRef,
  };
}

/** About page: Google's ProfilePage type with the full Person as mainEntity. */
export function profilePageSchema(): Schema {
  const url = absoluteUrl("/about");
  return {
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: `About ${site.name}`,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personSchema(),
  };
}

/** Blog posts and expedition reports. */
export function blogPostingSchema(entry: Post | Expedition): Schema {
  const url = absoluteUrl(entry.url);
  const isExpedition = "region" in entry;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: entry.title,
    description: entry.description,
    datePublished: entry.date,
    dateModified: entry.updated ?? entry.date,
    image: [`${url}/opengraph-image`, ...(entry.cover ? [absoluteUrl(entry.cover.src)] : [])],
    author: personRef,
    publisher: personRef,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    wordCount: entry.metadata.wordCount,
    ...(isExpedition
      ? {
          articleSection: "Expeditions",
          contentLocation: { "@type": "Place", name: entry.region },
        }
      : { articleSection: "Blog", keywords: entry.tags }),
  };
}

export type Crumb = { name: string; href: string };

export function breadcrumbSchema(items: Crumb[]): Schema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
