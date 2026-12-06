import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BlogListing } from "@/components/blog/BlogListing";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Writing by Sulaiman Ameer Khan on building web and mobile products with Next.js, React, Convex and Flutter, product management, and training for the mountains.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogListing />;
}
