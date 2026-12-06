import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Closes every post and trip report, linking back to /about (§5.3 internal linking). */
export function AuthorNote() {
  return (
    <aside
      aria-label="About the author"
      className="mt-16 flex items-center gap-4 rounded-2xl border border-border p-5"
    >
      <Image
        src={site.image}
        alt=""
        width={56}
        height={56}
        className="size-14 shrink-0 rounded-full object-cover object-top"
      />
      <p className="text-[0.9375rem] leading-relaxed text-muted">
        Written by{" "}
        <Link href="/about" className="font-medium text-fg hover:text-accent">
          {site.name}
        </Link>
        , a software engineer and product manager who spends the rest of his time in the mountains
        of northern Pakistan.
      </p>
    </aside>
  );
}
