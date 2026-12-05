import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";

// Placeholder home page. The real home page is built in Phase 3.
export default function Home() {
  return (
    <Container className="py-16 sm:py-28">
      <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
        {site.locations.map((l) => l.split(",")[0]).join(" · ")}
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-7xl">
        {site.name}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{site.tagline}</p>
    </Container>
  );
}
