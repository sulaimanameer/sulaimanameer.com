import { site } from "@/lib/site";

// Placeholder home page. The real home page is built in Phase 3.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">{site.name}</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{site.tagline}</p>
    </main>
  );
}
