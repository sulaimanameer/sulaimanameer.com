import type { Metadata } from "next";
import Link from "next/link";
import { rssAlternate } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Head back home, or browse expeditions and writing.",
  robots: { index: false, follow: true },
  alternates: { types: rssAlternate },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/expeditions", label: "Expeditions" },
  { href: "/blog", label: "Blog" },
] as const;

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-32">
      <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">404 · Off route</p>
      <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight font-medium tracking-tight text-balance sm:text-6xl">
        This trail doesn’t lead anywhere.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        The page you’re looking for has moved or never existed. Turn back and pick another route.
      </p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
