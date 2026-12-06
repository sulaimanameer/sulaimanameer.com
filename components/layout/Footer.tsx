import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { RidgeLine } from "@/components/ui/RidgeLine";
import { SocialLinks } from "@/components/ui/SocialLinks";

// Evaluated when the module loads (at build time), so pages stay fully static.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-24 sm:mt-32">
      <RidgeLine className="text-surface" />
      <div className="bg-surface">
        <Container className="pt-6 pb-10 sm:pt-4">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-sm">
              <p className="font-serif text-lg font-medium text-fg">{site.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{site.tagline}</p>
              <p className="mt-1 text-sm text-muted">{site.locations.join(" · ")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:items-end">
              <SocialLinks />
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {site.email}
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted">
            <p>
              © {year} {site.name}
            </p>
            <div className="flex items-center gap-5">
              <Link href="/now" className="hover:text-fg">
                Now
              </Link>
              <a href="/feed.xml" className="inline-flex items-center gap-1.5 hover:text-fg">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <circle cx="5.5" cy="18.5" r="2" />
                  <path d="M3.5 10.5a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7Zm0-6a16 16 0 0 1 16 16h-3a13 13 0 0 0-13-13Z" />
                </svg>
                RSS feed
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
