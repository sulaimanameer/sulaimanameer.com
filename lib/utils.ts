/*
 * Formatting helpers. Dates are formatted in UTC with a fixed locale so the
 * statically generated HTML is identical everywhere.
 */

const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const integer = new Intl.NumberFormat("en-US");

/** "2025-08-01T00:00:00.000Z" → "1 August 2025" */
export function formatDate(iso: string): string {
  return longDate.format(new Date(iso));
}

/** "2025-08-01T00:00:00.000Z" → "August 2025" */
export function formatMonthYear(iso: string): string {
  return monthYear.format(new Date(iso));
}

/** "2025-08-01T00:00:00.000Z" → "2025-08-01", for <time dateTime> and sitemaps. */
export function toDateOnly(iso: string): string {
  return iso.slice(0, 10);
}

/** Minutes (from Velite's s.metadata()) → "4 min read". */
export function formatReadingTime(minutes: number): string {
  return `${Math.max(1, Math.round(minutes))} min read`;
}

/** Estimate reading time for plain text at ~220 words per minute. */
export function readingTime(text: string, wordsPerMinute = 220): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/** 4690 → "4,690 m" (with a non-breaking space, so the unit never wraps alone). */
export function formatAltitude(metres: number): string {
  return `${integer.format(metres)} m`;
}

/** Keeps numbers and their units together in display text: "4,690 m" → "4,690 m". */
export function keepUnits(text: string): string {
  return text.replace(/(\d) (m|km|kms|days?|hours?)\b/g, "$1 $2");
}

/** Newest first. */
export function byDateDesc<T extends { date: string }>(a: T, b: T): number {
  return b.date.localeCompare(a.date);
}
