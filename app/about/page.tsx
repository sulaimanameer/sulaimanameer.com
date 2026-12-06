import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { profilePageSchema } from "@/components/seo/schemas";
import { allWork, expeditionTimeline } from "@/lib/content";
import { formatAltitude, formatMonthYear, keepUnits } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/PageHeader";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Chip } from "@/components/ui/Tag";
import { ResultBadge } from "@/components/expeditions/ResultBadge";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Sulaiman Ameer Khan: full stack developer and product manager in Islamabad and Jeddah, tech lead at EarnTask, and a mountaineer working toward 6,000 m.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-20">
      <JsonLd schemas={[profilePageSchema()]} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <div>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
            About {site.name}
          </h1>
          <div className="mt-8 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-pretty">
            {site.bio.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="order-first lg:order-none">
          <Image
            src={site.image}
            alt={`Portrait of ${site.name}`}
            width={1235}
            height={1600}
            sizes="(min-width: 1024px) 18rem, 11rem"
            className="aspect-[4/5] w-44 rounded-2xl object-cover object-top ring-1 ring-border lg:sticky lg:top-8 lg:w-full"
          />
        </div>
      </div>

      <div className="mt-20 flex max-w-3xl flex-col gap-16">
        <section aria-labelledby="aka-heading">
          <SectionHeading id="aka-heading" title="Also known as" />
          <p className="mt-5 leading-relaxed text-pretty">{site.bio.alsoKnownAs}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {[site.name, ...site.alternateNames].map((n) => (
              <li key={n}>
                <Chip>{n}</Chip>
              </li>
            ))}
          </ul>
        </section>

        {allWork.length > 0 ? (
          <section aria-labelledby="work-heading">
            <SectionHeading id="work-heading" title="Work" />
            <ul className="mt-2 divide-y divide-border">
              {allWork.map((w) => (
                <li key={w.slug}>
                  <Link
                    href={w.url}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                  >
                    <span className="font-medium group-hover:text-accent">{w.title}</span>
                    <span className="font-mono text-xs text-muted">
                      {w.role} · {w.period}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {expeditionTimeline.length > 0 ? (
          <section aria-labelledby="timeline-heading">
            <SectionHeading id="timeline-heading" title="In the mountains" />
            <ol className="relative mt-6 ml-1.5 border-l border-border">
              {expeditionTimeline.map((e) => (
                <li key={e.slug} className="relative pb-7 pl-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-bg bg-accent"
                  />
                  <p className="font-mono text-xs text-muted">
                    <time dateTime={e.date.slice(0, 10)}>{formatMonthYear(e.date)}</time>
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Link href={e.url} className="font-medium hover:text-accent">
                      {keepUnits(e.title)}
                    </Link>
                    <ResultBadge result={e.result} />
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {e.altitude ? `${formatAltitude(e.altitude)} · ` : ""}
                    {e.region}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading" title="What I work with" />
          <ul className="mt-5 flex flex-wrap gap-2">
            {site.knowsAbout.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="contact-heading">
          <SectionHeading id="contact-heading" title="Contact" />
          <p className="mt-5 leading-relaxed">
            The best way to reach me is by email at{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              {site.email}
            </a>
            . I&apos;m also on:
          </p>
          <SocialLinks className="mt-3" />
        </section>
      </div>
    </Container>
  );
}
