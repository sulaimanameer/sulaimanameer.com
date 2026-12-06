import Image from "next/image";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/PageHeader";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function Hero() {
  return (
    <Container className="pt-8 pb-16 sm:pt-16 sm:pb-24">
      <div className="flex flex-col gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-16">
        <div className="relative w-36 shrink-0 sm:w-44 md:w-72 lg:w-80">
          <Image
            src={site.image}
            alt={`Portrait of ${site.name}`}
            width={1235}
            height={1600}
            priority
            sizes="(min-width: 1024px) 20rem, (min-width: 768px) 18rem, 11rem"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-top ring-1 ring-border"
          />
        </div>
        <div className="max-w-2xl">
          <Eyebrow>{site.locations.map((l) => l.split(",")[0]).join(" · ")}</Eyebrow>
          <h1 className="mt-4 font-serif text-5xl leading-[1.04] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {site.bio.homeHeading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            {site.bio.homeIntro}
          </p>
          <SocialLinks className="mt-7" />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <ArrowLink href="/about">More about me</ArrowLink>
            <ArrowLink href="/expeditions">Expeditions</ArrowLink>
          </div>
        </div>
      </div>
    </Container>
  );
}
