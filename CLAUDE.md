# sulaimanameer.com — conventions

- Read PROJECT_PLAN.md before starting any task; work one phase at a time.
- Identity data (name, handles, URLs, bios) lives ONLY in lib/site.ts. Never hard-code it elsewhere.
- All pages must be statically generated. No client components unless interactive.
  - `cacheComponents` is intentionally off. Dynamic routes export `generateStaticParams` and
    `dynamicParams = false`, so unknown slugs are a static 404.
  - Filters (expedition type, blog tag) are static routes, not query strings.
- Every page exports metadata or generateMetadata with a unique title, description and canonical.
- JSON-LD is built from components/seo/schemas.ts and references the Person @id.
- Content lives in /content as MDX; validate frontmatter with the Velite schema.
  - Read content through lib/content.ts (sorted, drafts handled), not `#site/content` directly.
  - Render MDX with components/mdx/MDXContent.tsx. MDX images use `/images/...` paths; their
    dimensions are added at build time and a missing file fails the build.
  - Drafts (`draft: true`) appear only in `pnpm dev`. `pnpm todos` lists open TODO markers
    (`--strict` fails if a published file has one). If a new content file 404s in dev,
    restart `pnpm dev`: it caches `generateStaticParams`.
- Images: next/image, descriptive kebab-case filenames, meaningful alt text.
- Before finishing a task run: pnpm lint && pnpm typecheck && pnpm test (build, then the SEO,
  link and accessibility checks in scripts/). Before deploying, `pnpm todos --strict` must pass.
- Conventional commits (feat:, fix:, content:, chore:).

@AGENTS.md
