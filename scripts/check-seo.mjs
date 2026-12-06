#!/usr/bin/env node
/**
 * SEO checks over the production build (run `pnpm build` first, or `pnpm test`).
 *
 * For every prerendered page in .next/server/app it asserts:
 *   - exactly one <h1>
 *   - a non-empty <title>, unique across the site
 *   - a meta description of 50–160 characters, unique across the site
 *   - an absolute canonical URL that matches the page's own path
 *   - Open Graph (title, description, url, image) and a Twitter card
 *   - every JSON-LD block parses, and any Person reference uses the stable @id
 * Plus site-level checks: Person JSON-LD with sameAs on /, ProfilePage on /about,
 * BlogPosting + BreadcrumbList on reports and posts, and sitemap.xml, robots.txt
 * and feed.xml present and well formed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { parse } from "node-html-parser";

const SITE = "https://sulaimanameer.com";
const PERSON_ID = `${SITE}/#person`;
const APP_DIR = ".next/server/app";
const SKIP = new Set(["_not-found", "_global-error"]);

if (!existsSync(APP_DIR)) {
  console.error(`No build output at ${APP_DIR}. Run \`pnpm build\` first.`);
  process.exit(1);
}

const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** .next/server/app/blog/foo.html → /blog/foo ; index.html → / */
function routeFor(file) {
  const rel = relative(APP_DIR, file)
    .split(sep)
    .join("/")
    .replace(/\.html$/, "");
  return rel === "index" ? "/" : `/${rel}`;
}

const pages = walk(APP_DIR)
  .filter((f) => f.endsWith(".html"))
  .map((file) => ({ file, route: routeFor(file) }))
  .filter(({ route }) => !SKIP.has(route.slice(1)));

const titles = new Map();
const descriptions = new Map();
const graphs = new Map();

for (const { file, route } of pages) {
  const root = parse(readFileSync(file, "utf8"));
  const meta = (attr, value) =>
    root.querySelector(`meta[${attr}="${value}"]`)?.getAttribute("content")?.trim() ?? "";

  // Exactly one H1
  const h1s = root.querySelectorAll("h1");
  if (h1s.length !== 1) fail(route, `expected exactly one <h1>, found ${h1s.length}`);

  // Title
  const title = root.querySelector("title")?.text.trim() ?? "";
  if (!title) fail(route, "missing <title>");
  else if (titles.has(title)) fail(route, `duplicate <title> (also on ${titles.get(title)})`);
  else titles.set(title, route);

  // Description
  const description = meta("name", "description");
  if (!description) fail(route, "missing meta description");
  else {
    if (description.length < 50 || description.length > 160) {
      fail(route, `meta description is ${description.length} chars (want 50–160)`);
    }
    if (descriptions.has(description)) {
      fail(route, `duplicate meta description (also on ${descriptions.get(description)})`);
    } else descriptions.set(description, route);
  }

  // Canonical
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
  const expected = route === "/" ? SITE : `${SITE}${route}`;
  if (!canonical) fail(route, "missing canonical");
  else if (canonical !== expected) fail(route, `canonical is ${canonical}, expected ${expected}`);

  // Open Graph + Twitter
  for (const prop of ["og:title", "og:description", "og:url", "og:image", "og:site_name"]) {
    if (!meta("property", prop)) fail(route, `missing ${prop}`);
  }
  if (meta("property", "og:url") && meta("property", "og:url") !== expected) {
    fail(route, `og:url is ${meta("property", "og:url")}, expected ${expected}`);
  }
  if (meta("name", "twitter:card") !== "summary_large_image") {
    fail(route, "twitter:card should be summary_large_image");
  }

  // JSON-LD
  const nodes = [];
  for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const json = JSON.parse(script.text);
      nodes.push(...(json["@graph"] ?? [json]));
    } catch (e) {
      fail(route, `invalid JSON-LD: ${e.message}`);
    }
  }
  graphs.set(route, nodes);
  for (const node of nodes) {
    for (const key of ["author", "publisher", "mainEntity"]) {
      const ref = node[key];
      if (ref && ref["@id"] && ref["@id"] !== PERSON_ID) {
        fail(route, `${node["@type"]}.${key} points to ${ref["@id"]}, expected ${PERSON_ID}`);
      }
    }
  }
}

// ---- Structured data per page type
const types = (route) => (graphs.get(route) ?? []).map((n) => n["@type"]);

const home = graphs.get("/") ?? [];
const person = home.find((n) => n["@type"] === "Person");
if (!types("/").includes("WebSite")) fail("/", "missing WebSite JSON-LD");
if (!person) fail("/", "missing Person JSON-LD");
else {
  if (person["@id"] !== PERSON_ID) fail("/", `Person @id is ${person["@id"]}`);
  if (!Array.isArray(person.sameAs) || person.sameAs.length < 5) {
    fail("/", "Person.sameAs should list the social profiles");
  }
}

const about = (graphs.get("/about") ?? []).find((n) => n["@type"] === "ProfilePage");
if (!about) fail("/about", "missing ProfilePage JSON-LD");
else if (about.mainEntity?.["@type"] !== "Person")
  fail("/about", "ProfilePage.mainEntity must be a Person");

for (const { route } of pages) {
  const isReport = /^\/(blog|expeditions)\/[^/]+$/.test(route) && !route.startsWith("/blog/tags");
  const isDetail = isReport || /^\/work\/[^/]+$/.test(route);
  if (isReport && !types(route).includes("BlogPosting")) fail(route, "missing BlogPosting JSON-LD");
  if (isDetail && !types(route).includes("BreadcrumbList"))
    fail(route, "missing BreadcrumbList JSON-LD");
}

// ---- Sitemap, robots, feed
const body = (name) => {
  const file = join(APP_DIR, `${name}.body`);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
};

const sitemap = body("sitemap.xml");
if (!sitemap) fail("/sitemap.xml", "not generated");
else {
  for (const { route } of pages) {
    const url = route === "/" ? SITE : `${SITE}${route}`;
    if (!sitemap.includes(`<loc>${url}</loc>`)) fail("/sitemap.xml", `missing ${url}`);
  }
}

const robots = body("robots.txt");
if (!robots) fail("/robots.txt", "not generated");
else if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`))
  fail("/robots.txt", "does not link the sitemap");

const feed = body("feed.xml");
if (!feed) fail("/feed.xml", "not generated");
else if (!feed.includes("<rss") || !feed.includes("<channel>"))
  fail("/feed.xml", "not an RSS document");

// ---- Report
if (errors.length) {
  console.error(`✖ SEO check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ SEO check passed for ${pages.length} pages, sitemap, robots and feed.`);
