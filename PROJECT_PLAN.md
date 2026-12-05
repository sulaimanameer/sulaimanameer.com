# sulaimanameer.com — Project Plan

Personal website for **Sulaiman Ameer Khan**: software engineer, product manager and mountaineer.
This plan is written to be executed phase by phase in Claude Code inside a new, empty repo.

---

## 0. Goals and success criteria

**Primary goal:** rank #1 on Google for "Sulaiman Ameer" and "Sulaiman Ameer Khan", and appear on page 1 for "Sulaiman Khan" + qualifiers (developer, mountaineer, Islamabad, Jeddah).

**Secondary goals**
- Single canonical "home" that every social profile links to.
- A place to publish two content streams: engineering posts and expedition/trip reports.
- Fast, accessible, easy to update by adding Markdown/MDX files.

**Done means**
- [ ] Live at `https://sulaimanameer.com` (www → apex redirect, HTTPS).
- [ ] Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, SEO (mobile).
- [ ] Person + ProfilePage + BlogPosting JSON-LD validate in Google's Rich Results Test with no errors.
- [ ] `sitemap.xml`, `robots.txt`, RSS feed live; sitemap submitted in Search Console.
- [ ] Home page indexed (Search Console → URL Inspection → "URL is on Google").
- [ ] Every social profile's link field points to the site.

---

## 1. Tech stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js (latest stable), App Router, TypeScript strict | Static generation for every page (`generateStaticParams`) |
| Styling | Tailwind CSS v4 | Dark mode via `class` strategy + system default |
| Content | MDX files in `/content`, typed with **Velite** | Fallback: Content Collections or `gray-matter` + `next-mdx-remote` |
| Fonts | `next/font` (one sans for UI, optionally one serif for headings) | Self-hosted, no layout shift |
| Images | `next/image`, assets in `/public/images` | Descriptive filenames, always alt text |
| OG images | `next/og` (`ImageResponse`) | Auto-generated per page/post |
| SEO plumbing | `app/sitemap.ts`, `app/robots.ts`, `generateMetadata`, JSON-LD components | No SEO plugin needed |
| RSS | Route handler at `/feed.xml` | Blog + expeditions |
| Analytics | Vercel Web Analytics (free tier) | Privacy-friendly, no cookie banner |
| Hosting | Vercel (Hobby plan) | Git-push deploys, preview URLs |
| Quality | ESLint, Prettier, `tsc --noEmit`, Lighthouse CI (optional) | |
| Package manager | pnpm | |

---

## 2. Information architecture

```
/                       Home: hero intro, photo, short bio, featured work, latest posts, latest expedition, social links
/about                  Full bio (third person), photo, timeline, skills, "also known as", contact
/work                   Index of ventures and projects
/work/[slug]            Case study per project (EarnTask, QuickGem, InSpace Web, Bizloc, …)
/expeditions            Index of climbs, treks and races; upcoming (Falak Sar 2027) pinned at top
/expeditions/[slug]     Trip report: stats box (altitude, region, date, duration, result), story, photos
/blog                   Engineering and general writing, tag filter
/blog/[slug]            Post
/now                    (optional) What I'm focused on this month
/feed.xml               RSS
/sitemap.xml            Generated
/robots.txt             Generated
/404                    Custom not-found
```

Navigation: **Home · About · Work · Expeditions · Blog**. The footer has social icons, email, RSS and © line with the full name.

---

## 3. Repository structure

```
.
├── app/
│   ├── layout.tsx                 # Root layout, fonts, theme, analytics, site-wide metadata
│   ├── page.tsx                   # Home
│   ├── about/page.tsx
│   ├── work/page.tsx
│   ├── work/[slug]/page.tsx
│   ├── expeditions/page.tsx
│   ├── expeditions/[slug]/page.tsx
│   ├── blog/page.tsx
│   ├── blog/[slug]/page.tsx
│   ├── now/page.tsx
│   ├── feed.xml/route.ts
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── opengraph-image.tsx        # Default OG image
│   ├── not-found.tsx
│   └── icon.png / apple-icon.png
├── components/
│   ├── seo/JsonLd.tsx             # <script type="application/ld+json">
│   ├── seo/schemas.ts             # personSchema(), profilePageSchema(), blogPostingSchema(), breadcrumbSchema()
│   ├── layout/Header.tsx, Footer.tsx, ThemeToggle.tsx
│   ├── home/Hero.tsx, FeaturedWork.tsx, LatestPosts.tsx
│   ├── expeditions/StatsBox.tsx, ExpeditionCard.tsx
│   ├── mdx/MDXComponents.tsx      # Styled headings, links, images, callouts, code blocks
│   └── ui/…                       # Small primitives (Card, Tag, Button, SocialLinks)
├── content/
│   ├── blog/*.mdx
│   ├── expeditions/*.mdx
│   └── work/*.mdx
├── lib/
│   ├── site.ts                    # Single source of truth: name, URLs, handles, bio strings
│   └── utils.ts                   # Date formatting, reading time, etc.
├── public/images/
│   ├── sulaiman-ameer-khan.jpg    # Main portrait (from the provided photo)
│   └── expeditions/<slug>/…
├── velite.config.ts
├── CLAUDE.md                      # Conventions for Claude Code (see §9)
├── PROJECT_PLAN.md                # This file
└── README.md
```

---

## 4. Single source of truth: `lib/site.ts`

Every page, schema and footer reads from here. Nothing about identity is hard-coded elsewhere.

```ts
export const site = {
  url: "https://sulaimanameer.com",
  name: "Sulaiman Ameer Khan",
  alternateNames: ["Sulaiman Ameer", "Sulaiman Khan"],
  givenName: "Sulaiman",
  familyName: "Khan",
  jobTitle: "Software Engineer & Product Manager",
  tagline: "Software engineer & product manager · Mountaineer working toward 6,000 m",
  locations: ["Islamabad, Pakistan", "Jeddah, Saudi Arabia"],
  email: "hello@sulaimanameer.com", // TODO: confirm once the mailbox is set up
  image: "/images/sulaiman-ameer-khan.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/sulaimanameer/",
    github: "https://github.com/sulaimanameer",
    instagram: "https://www.instagram.com/sulaimanameer/",
    facebook: "https://www.facebook.com/sulaimanameerkhan",
    tiktok: "https://www.tiktok.com/@sulaimanameerkhan",
    youtube: "https://www.youtube.com/@sulaimanameerkhan",
    x: "https://x.com/sulaimanameerk",
  },
  knowsAbout: [
    "Next.js", "React", "TypeScript", "Tailwind CSS", "Convex", "Flutter",
    "Product management", "Technical pre-sales", "Mountaineering", "Trail running",
  ],
  worksFor: [
    { name: "EarnTask", url: "https://earntask.io", role: "Technical Lead" },
    { name: "QuickGem Solutions", role: "Co-founder" },
    { name: "InSpace Web", role: "Delivery Manager" },
  ],
} as const;
```

---

## 5. SEO specification (the part that matters most)

### 5.1 Metadata
- Root `metadata` in `app/layout.tsx`:
  - `metadataBase: new URL(site.url)`
  - `title: { default: "Sulaiman Ameer Khan — Software Engineer & Mountaineer", template: "%s · Sulaiman Ameer Khan" }`
  - `description`: 150–160 chars and must contain the full name. Example: "Sulaiman Ameer Khan is a full stack developer and product manager based in Islamabad and Jeddah, and a mountaineer working toward his first 6,000 m peak."
  - `alternates.canonical` on every page
  - `openGraph` (type `website` / `article`, `siteName`, `locale: en_US`) and `twitter` (`summary_large_image`, `creator: "@sulaimanameerk"`)
  - `authors`, `creator`, `publisher` = full name
- Every page has a unique `<title>` and description. Posts use frontmatter values.
- **H1 rules:** the home H1 contains "Sulaiman Ameer Khan". Exactly one H1 per page.

### 5.2 Structured data (JSON-LD)
Use one stable entity ID, `https://sulaimanameer.com/#person`, and reference it everywhere.

- **Home** (`/`): `WebSite` + `Person` (full object).
- **About** (`/about`): `ProfilePage` with `mainEntity` → `Person` (full object). Google uses this type for profile pages.
- **Blog post / expedition report:** `BlogPosting` with `author: { "@id": "https://sulaimanameer.com/#person" }`, `datePublished`, `dateModified`, `image`, `headline`.
- **Work and expedition detail pages:** `BreadcrumbList`.

Full `Person` object:
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://sulaimanameer.com/#person",
  "name": "Sulaiman Ameer Khan",
  "alternateName": ["Sulaiman Ameer", "Sulaiman Khan"],
  "givenName": "Sulaiman",
  "familyName": "Khan",
  "url": "https://sulaimanameer.com",
  "image": "https://sulaimanameer.com/images/sulaiman-ameer-khan.jpg",
  "jobTitle": "Software Engineer & Product Manager",
  "description": "Full stack developer, product manager and mountaineer based in Islamabad and Jeddah.",
  "email": "mailto:hello@sulaimanameer.com",
  "homeLocation": [
    { "@type": "Place", "name": "Islamabad, Pakistan" },
    { "@type": "Place", "name": "Jeddah, Saudi Arabia" }
  ],
  "nationality": { "@type": "Country", "name": "Pakistan" },
  "worksFor": [
    { "@type": "Organization", "name": "EarnTask", "url": "https://earntask.io" },
    { "@type": "Organization", "name": "QuickGem Solutions" },
    { "@type": "Organization", "name": "InSpace Web" }
  ],
  "knowsAbout": ["Next.js", "React", "TypeScript", "Convex", "Flutter", "Product management", "Mountaineering"],
  "sameAs": [
    "https://www.linkedin.com/in/sulaimanameer/",
    "https://github.com/sulaimanameer",
    "https://www.instagram.com/sulaimanameer/",
    "https://www.facebook.com/sulaimanameerkhan",
    "https://www.tiktok.com/@sulaimanameerkhan",
    "https://www.youtube.com/@sulaimanameerkhan",
    "https://x.com/sulaimanameerk"
  ]
}
```
Generate this from `lib/site.ts` instead of pasting it.

### 5.3 Technical SEO
- `app/sitemap.ts`: every static route + every MDX entry, with `lastModified` from frontmatter.
- `app/robots.ts`: allow all, link the sitemap.
- `www.sulaimanameer.com` → 308 redirect to the apex (configured in Vercel).
- Trailing-slash policy: none (Next default). Keep it consistent.
- Images: filenames include the name or the subject (`sulaiman-ameer-khan-sukai-sar-summit.jpg`); alt text describes the image and includes the name where natural.
- Use `rel="me"` on social links in the footer. This is the standard way to say that the profiles belong to the same person.
- Internal linking: every post links to `/about`, and the About page links to the best work and expedition pages.
- On the About page, include one natural sentence such as "Sulaiman Ameer Khan, known to many as Sulaiman Khan, …" so both name forms appear in the text.

### 5.4 Performance and accessibility
- All pages statically generated, with no client JS except the theme toggle and analytics.
- Hero portrait: `next/image` with `priority`, explicit sizes, AVIF/WebP.
- Color contrast must meet WCAG AA, with visible focus styles, a skip link and semantic landmarks.
- Respect `prefers-reduced-motion`.

---

## 6. Content model (frontmatter)

**`content/blog/*.mdx`**
```yaml
title: string
description: string        # 140–160 chars
date: 2026-12-10
updated: 2026-12-12        # optional
tags: [nextjs, convex]
cover: /images/blog/<slug>/cover.jpg   # optional
draft: false
```

**`content/expeditions/*.mdx`**
```yaml
title: "Sukai Sar (~4,700 m), Allai Valley"
description: string
date: 2025-08-01           # summit/attempt date
peak: "Sukai Sar"
altitude: 4700             # metres
region: "Allai Valley, Khyber Pakhtunkhwa"
type: climb | trek | race
result: summit | attempt | completed | planned
duration: "4 days"
cover: /images/expeditions/sukai-sar/cover.jpg
draft: false
```

**`content/work/*.mdx`**
```yaml
title: "EarnTask"
role: "Technical Lead"
period: "2025 – present"
url: "https://earntask.io"
stack: [Next.js, TypeScript, Convex, Tailwind]
summary: string
order: 1
```

---

## 7. Seed content

### 7.1 Bios (approved)
**Social bio**
> Software engineer & product manager
> Mountaineer working toward 6,000 m
> Islamabad | Jeddah 🇵🇰🇸🇦
> sulaimanameer.com

**Home intro**
> **Hi, I'm Sulaiman Ameer Khan.**
> I build web and mobile products, and spend the rest of my time in the mountains of northern Pakistan.

**About page (third person)**
> Sulaiman Ameer Khan is a full stack developer and product manager based between Islamabad, Pakistan and Jeddah, Saudi Arabia. He is the technical lead at EarnTask, manages delivery at InSpace Web, a digital agency serving clients in Australia and the US, and is a co-founder of QuickGem Solutions. He builds products with Next.js, React, TypeScript, Convex and Flutter, and his background spans product management, full stack engineering and technical pre-sales.
>
> Outside of work, Sulaiman is a mountaineer and runner. Since his first summit, Makra Peak, in July 2022, he has trekked to Nanga Parbat Base Camp and climbed peaks across northern Pakistan, including Musa ka Musalla, Churko Peak and Sukai Sar (~4,700 m). He ran the Madinah Half Marathon in 2025 and is now preparing for his biggest climb yet, Falak Sar (~5,950 m) in Swat, in 2027.
>
> Here he writes about both: lessons from building software, and reports from the mountains.

### 7.2 Work entries to create
| Slug | Title | Role | Notes |
|---|---|---|---|
| `earntask` | EarnTask | Technical Lead | Performance work, features, UI/UX redesign. Link earntask.io |
| `quickgem-solutions` | QuickGem Solutions | Co-founder | TODO: one-paragraph description |
| `inspace-web` | InSpace Web | Delivery Manager | Digital agency, clients in AU/US |
| `bizloc` | Bizloc | Developer | Flutter app, commercial property compatibility platform |

### 7.3 Expedition entries to create (fill dates and photos)
| Slug | Title | Altitude | Result |
|---|---|---|---|
| `makra-peak` | Makra Peak, first summit | TODO | summit (Jul 2022) |
| `musa-ka-musalla` | Musa ka Musalla | 4,080 m | summit ×2 |
| `tiger-peak` | Tiger Peak | TODO | summit |
| `churko-peak` | Churko Peak | ~4,280 m | summit |
| `sukai-sar` | Sukai Sar, Allai Valley | ~4,700 m | summit, hardest so far |
| `chamra-peak` | Chamra Peak | turned back at ~4,200–4,300 m | attempt |
| `nanga-parbat-base-camp` | Nanga Parbat Base Camp | TODO | trek |
| `seh-kundi-meadows` | Seh Kundi Meadows | TODO | trek |
| `madinah-half-marathon` | Madinah Half Marathon | — | completed (2025) |
| `islamabad-half-marathon` | Islamabad Half Marathon | — | Dec 2026 |
| `falak-sar-2027` | Falak Sar 2027 | ~5,950 m | planned, pinned at top |

Trip reports with real details (route, days, gear, mistakes, photos) are the content most likely to attract links. Few people write detailed reports on these peaks.

### 7.4 First six blog posts (one every two weeks after launch)
1. "Why I built my personal site with Next.js + Velite" (engineering, links to the GitHub repo)
2. "Sukai Sar: my hardest climb so far" (expedition)
3. A technical deep dive from EarnTask work, such as a performance optimisation (engineering)
4. "Training for 6,000 m from a desk job" (crossover)
5. "Gear list for Falak Sar" (expedition, gets search traffic)
6. A lesson learned on Convex or Flutter (engineering)

---

## 8. Design direction
- Feel: calm, typographic, lots of whitespace, with an accent colour taken from glacier blue or alpine slate. No templated portfolio look.
- Hero: name as a large H1, the one-line intro, the portrait on the right on desktop and above the text on mobile, then social icons.
- Expedition cards show altitude prominently (e.g. **4,700 m**) with a small region label, and a mountain-profile divider as a subtle motif.
- Light and dark themes, both checked for contrast.
- Ask Claude Code to use its frontend-design guidance before building UI.

---

## 9. `CLAUDE.md` to put in the repo root

```md
# sulaimanameer.com — conventions

- Read PROJECT_PLAN.md before starting any task; work one phase at a time.
- Identity data (name, handles, URLs, bios) lives ONLY in lib/site.ts. Never hard-code it elsewhere.
- All pages must be statically generated. No client components unless interactive.
- Every page exports metadata or generateMetadata with a unique title, description and canonical.
- JSON-LD is built from components/seo/schemas.ts and references the Person @id.
- Content lives in /content as MDX; validate frontmatter with the Velite schema.
- Images: next/image, descriptive kebab-case filenames, meaningful alt text.
- Before finishing a task run: pnpm lint && pnpm typecheck && pnpm build.
- Conventional commits (feat:, fix:, content:, chore:).
```

---

## 10. Execution phases (with Claude Code prompts)

Run each phase as a separate Claude Code session or task. Commit at the end of each phase.

### Phase 0: Repo and scaffold (≈30 min)
**You do (manually):**
1. Create the GitHub repo `sulaimanameer/sulaimanameer.com` (public, so it also works as a portfolio piece).
2. Clone it, copy in `PROJECT_PLAN.md` and the portrait as `public/images/sulaiman-ameer-khan.jpg`.

**Prompt:**
> Read PROJECT_PLAN.md. Execute Phase 0: scaffold a Next.js (latest, App Router, TypeScript strict, Tailwind v4, ESLint, pnpm, src-less `app/` dir) project in this repo without overwriting PROJECT_PLAN.md or public/images. Add Prettier, a `typecheck` script, and create CLAUDE.md from §9. Create lib/site.ts from §4. Make sure `pnpm build` passes, then commit.

**Acceptance:** `pnpm dev` runs, `pnpm build` passes, CLAUDE.md and lib/site.ts exist.

### Phase 1: Layout, design system, navigation (≈1–2 h)
**Prompt:**
> Execute Phase 1 of PROJECT_PLAN.md. Build the root layout with next/font, light/dark theme (system default + toggle), Header with nav (Home, About, Work, Expeditions, Blog), Footer with social icons from lib/site.ts using rel="me", email, RSS link and © Sulaiman Ameer Khan. Follow the design direction in §8 and use frontend-design guidance. Add skip link, focus styles, and a custom not-found page.

**Acceptance:** the layout works on mobile and desktop in both themes, and keyboard navigation works.

### Phase 2: Content system (≈1–2 h)
**Prompt:**
> Execute Phase 2: set up Velite with collections for blog, expeditions and work using the frontmatter schemas in §6 (drafts excluded in production). Add MDXComponents with styled typography, images (next/image), callouts and syntax-highlighted code blocks. Add reading-time and date utilities. Create one sample entry in each collection.

**Acceptance:** sample entries type-check, and a bad frontmatter value fails the build.

### Phase 3: Pages (≈3–4 h)
**Prompt:**
> Execute Phase 3: build Home, About, Work index + detail, Expeditions index + detail (with StatsBox; planned/upcoming pinned at top; filter by type), Blog index (tag filter) + detail, and /now. Use the approved bios in §7.1 verbatim. Home hero uses the portrait with priority loading. All routes statically generated via generateStaticParams.

**Acceptance:** every route in §2 renders, `pnpm build` output shows all routes as static (○ / ●).

### Phase 4: SEO layer (≈2 h), the most important phase
**Prompt:**
> Execute Phase 4 exactly as specified in §5: root metadata with title template, per-page generateMetadata with canonicals, OG/Twitter tags, JSON-LD (WebSite + Person on home, ProfilePage on about, BlogPosting on posts and expedition reports, BreadcrumbList on detail pages) generated from lib/site.ts with the stable @id, sitemap.ts, robots.ts, RSS at /feed.xml, and next/og OG images (default + per post with title and name). Add a test or script that builds the site and asserts every page has exactly one H1, a title, a description and a canonical.

**Acceptance:**
- View source on `/` shows the Person JSON-LD with all the `sameAs` links.
- `/sitemap.xml`, `/robots.txt` and `/feed.xml` load correctly.
- The Rich Results Test (run after deploy) reports no errors.

### Phase 5: Seed real content (≈2–3 h, mostly your writing)
**Prompt:**
> Execute Phase 5: create all work entries from §7.2 and expedition entries from §7.3 with the data given; leave clear TODO markers where I need to add dates, descriptions and photos. Create the first blog post from §7.4 (#1) as a draft outline.

**You do:** fill in TODOs, add photos to `public/images/expeditions/<slug>/`, and write the Sukai Sar report properly.

### Phase 6: QA (≈1 h)
**Prompt:**
> Execute Phase 6: run lint, typecheck and build; check for broken internal links; audit accessibility (landmarks, alt text, contrast, headings); run Lighthouse on Home, About, one expedition and one post (mobile) and fix anything under 95. Report results.

**Acceptance:** the "Done means" checklist in §0 passes locally.

### Phase 7: Deploy and domain (≈30 min, manual)
1. vercel.com → **Add New Project** → import `sulaimanameer/sulaimanameer.com` → Deploy.
2. Project → **Settings → Domains** → add `sulaimanameer.com` and `www.sulaimanameer.com`, and set www to redirect to the apex.
3. At your registrar, add the DNS records Vercel shows (an A record for the apex, a CNAME for www). Keep the existing Google TXT and email (MX/SPF/DKIM) records untouched.
4. Enable **Vercel Web Analytics** in the project.
5. Wait for HTTPS to be issued, then open the site on your phone and check it.

### Phase 8: Indexing and promotion (≈1 h, then ongoing)
1. **Search Console** → Sitemaps → submit `https://sulaimanameer.com/sitemap.xml`.
2. URL Inspection → `https://sulaimanameer.com/` → **Request indexing**. Repeat for `/about`.
3. **Bing Webmaster Tools** → import from Search Console. This covers Bing, DuckDuckGo and ChatGPT search.
4. Run `/` and `/about` through the **Rich Results Test** and **validator.schema.org**.
5. Put `https://sulaimanameer.com` in the link field of every profile (Instagram, Facebook, TikTok, YouTube, X, LinkedIn "Website" + Featured, GitHub profile URL + profile README).
6. Ask EarnTask, QuickGem and InSpace Web to link your name to the site from their team or About pages.
7. Publish on the content calendar in §7.4, and share each post on LinkedIn and Instagram with a link back.
8. Check Search Console → Performance weekly for queries containing "sulaiman".

---

## 11. Timeline

| Week | Work |
|---|---|
| 1 | Phases 0–4 (site built, SEO in place) |
| 2 | Phases 5–7 (content, QA, live on domain) |
| 2 | Phase 8 (indexing, links on all profiles) |
| 3–12 | One post every 2 weeks, trip reports with photos, company backlinks |

**What to expect:** the site usually appears for "Sulaiman Ameer Khan" within 1–3 weeks of indexing. Reaching #1 for "Sulaiman Ameer" depends on consistent profiles and a few outside links. "Sulaiman Khan" is a long-term goal that depends on content and press coverage (e.g. the Falak Sar climb).

---

## 12. Out of scope for v1 (possible later additions)
- Newsletter (Buttondown or Resend)
- Photo gallery with EXIF/location
- Strava or Garmin integration for live training stats
- Urdu/Arabic versions of the About page (`hreflang`)
- Comments on posts
