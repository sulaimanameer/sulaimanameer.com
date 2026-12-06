import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "image-size";
import { defineCollection, defineConfig, s } from "velite";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { rehypeImageSize } from "./lib/mdx/rehype-image-size";

/** Drafts are visible in `next dev` only; every other build drops them. */
const includeDrafts = process.env.NODE_ENV === "development";

/** Slug = file name without extension, e.g. content/blog/hello-world.mdx → hello-world. */
const slugFromPath = (path: string) => path.split("/").pop()!;

/**
 * A site-relative image path that must exist in /public.
 * Output: { src, width, height } so pages can render it with next/image.
 */
const publicImage = () =>
  s
    .string()
    .regex(
      /^\/images\/.+\.(jpe?g|png|webp|avif)$/i,
      "Use a /images/… path to a jpg, png, webp or avif",
    )
    .refine((p) => existsSync(join(process.cwd(), "public", p)), {
      message: "Image file not found in /public",
    })
    .transform((src) => {
      const file = join(process.cwd(), "public", src);
      if (!existsSync(file)) return { src, width: 0, height: 0 };
      const { width, height } = imageSize(readFileSync(file));
      return { src, width, height };
    });

/**
 * YYYY-MM-DD → ISO string. Replaces Velite's s.isodate(), which throws a bare
 * "Invalid time value" on bad input instead of a readable validation error.
 * (Zod still runs the transform after a failed check, so it must not throw.)
 */
const isoDate = () =>
  s
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use a YYYY-MM-DD date")
    .refine((v) => !Number.isNaN(Date.parse(v)), "Not a real calendar date")
    .transform((v) => {
      const d = new Date(`${v}T00:00:00.000Z`);
      return Number.isNaN(d.getTime()) ? v : d.toISOString();
    });

const slugTag = s.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Tags are lowercase kebab-case");

const description = s
  .string()
  .min(100, "Description should be at least 100 characters (aim for 140–160)")
  .max(160, "Description must be 160 characters or fewer");

const blog = defineCollection({
  name: "Post",
  pattern: "blog/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string().min(3).max(100),
      description,
      date: isoDate(),
      updated: isoDate().optional(),
      tags: s.array(slugTag).default([]),
      cover: publicImage().optional(),
      coverAlt: s.string().min(10).optional(),
      draft: s.boolean().default(false),
      metadata: s.metadata(),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => {
      const slug = slugFromPath(path);
      return { ...data, slug, url: `/blog/${slug}` };
    }),
});

const expeditions = defineCollection({
  name: "Expedition",
  pattern: "expeditions/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string().min(3).max(100),
      description,
      date: isoDate(),
      updated: isoDate().optional(),
      peak: s.string().optional(),
      altitude: s.number().int().positive().max(8849).optional(),
      region: s.string(),
      type: s.enum(["climb", "trek", "race"]),
      result: s.enum(["summit", "attempt", "completed", "planned"]),
      duration: s.string().optional(),
      cover: publicImage().optional(),
      coverAlt: s.string().min(10).optional(),
      draft: s.boolean().default(false),
      metadata: s.metadata(),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => {
      const slug = slugFromPath(path);
      return { ...data, slug, url: `/expeditions/${slug}` };
    }),
});

const work = defineCollection({
  name: "Work",
  pattern: "work/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string().min(2).max(80),
      role: s.string(),
      period: s.string(),
      url: s.string().url().optional(),
      stack: s.array(s.string()).default([]),
      summary: s.string().min(20).max(200),
      order: s.number().int(),
      draft: s.boolean().default(false),
      body: s.mdx(),
    })
    // Frontmatter `url` is the project's external site; it is exposed as `website`
    // so that `url` means the page on this site, as in the other collections.
    .transform(({ path, url: website, ...data }) => {
      const slug = slugFromPath(path);
      return { ...data, website, slug, url: `/work/${slug}` };
    }),
});

/** The /now page: a single MDX file, updated in place. */
const now = defineCollection({
  name: "Now",
  pattern: "now.mdx",
  single: true,
  schema: s.object({
    updated: isoDate(),
    body: s.mdx(),
  }),
});

const prettyCode: PrettyCodeOptions = {
  theme: { light: "github-light", dark: "github-dark-dimmed" },
  keepBackground: false,
  defaultLang: { block: "plaintext" },
};

export default defineConfig({
  root: "content",
  // Strictness is set per run: `velite build --strict` and `next build` fail on any
  // invalid entry; `next dev` logs and skips it (see next.config.ts).
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { blog, expeditions, work, now },
  mdx: {
    copyLinkedFiles: false,
    rehypePlugins: [rehypeSlug, rehypeImageSize, [rehypePrettyCode, prettyCode]],
  },
  prepare: (data) => {
    if (includeDrafts) return;
    data.blog = data.blog.filter((p) => !p.draft);
    data.expeditions = data.expeditions.filter((e) => !e.draft);
    data.work = data.work.filter((w) => !w.draft);
  },
});
