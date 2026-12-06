#!/usr/bin/env node
/**
 * Internal link check over the production build (run `pnpm build` first, or `pnpm test`).
 *
 * Every internal href/src/srcset on every prerendered page must resolve to:
 *   - a built route (page, route handler or metadata image), or
 *   - a file in /public, or
 *   - a built asset in .next/static (/_next/static/…), or
 *   - for /_next/image, a source image that exists in /public.
 * Same-page and cross-page #fragments must match an id on the target page.
 * External links are not fetched; they are only checked for rel="noopener" when
 * they open in a new tab.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { parse } from "node-html-parser";

const SITE = "https://sulaimanameer.com";
const APP_DIR = ".next/server/app";
const SKIP = new Set(["/_not-found", "/_global-error"]);

if (!existsSync(APP_DIR)) {
  console.error(`No build output at ${APP_DIR}. Run \`pnpm build\` first.`);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const toRoute = (file, ext) => {
  const rel = relative(APP_DIR, file).split(sep).join("/").slice(0, -ext.length);
  return rel === "index" ? "/" : `/${rel}`;
};

const files = walk(APP_DIR);
const pageFiles = files
  .filter((f) => f.endsWith(".html"))
  .map((file) => ({ file, route: toRoute(file, ".html") }))
  .filter(({ route }) => !SKIP.has(route));

// Every route the build can serve: HTML pages plus route handlers and
// metadata images (sitemap.xml, feed.xml, opengraph-image, icon …), stored as .body.
const routes = new Set([
  ...pageFiles.map((p) => p.route),
  ...files.filter((f) => f.endsWith(".body")).map((f) => toRoute(f, ".body")),
]);

const pages = new Map(
  pageFiles.map(({ file, route }) => [route, parse(readFileSync(file, "utf8"))]),
);
const idsOn = new Map(
  [...pages].map(([route, root]) => [
    route,
    new Set(root.querySelectorAll("[id]").map((el) => el.getAttribute("id"))),
  ]),
);

const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
let checked = 0;

const publicFile = (path) => {
  const file = join("public", decodeURIComponent(path));
  return existsSync(file) && statSync(file).isFile();
};

/** Resolves one internal URL; returns an error message or null. */
function resolve(raw, fromRoute) {
  let url;
  try {
    url = new URL(raw, `${SITE}${fromRoute}`);
  } catch {
    return `unparseable URL ${raw}`;
  }
  if (url.origin !== SITE) return null; // external
  const path = url.pathname.replace(/\/$/, "") || "/";

  if (path.startsWith("/_next/static/")) {
    return existsSync(join(".next/static", decodeURIComponent(path.slice(14))))
      ? null
      : `missing build asset ${path}`;
  }
  if (path === "/_next/image") {
    const src = url.searchParams.get("url") ?? "";
    return publicFile(src) ? null : `next/image source not in /public: ${src}`;
  }
  if (!routes.has(path) && !publicFile(path)) return `broken link ${raw}`;

  if (url.hash.length > 1) {
    const ids = idsOn.get(path);
    const id = decodeURIComponent(url.hash.slice(1));
    if (ids && !ids.has(id)) return `missing anchor ${raw} (no id="${id}" on ${path})`;
  }
  return null;
}

for (const [route, root] of pages) {
  const urls = new Set();
  for (const el of root.querySelectorAll("a[href], link[href]")) {
    urls.add(el.getAttribute("href"));
  }
  for (const el of root.querySelectorAll("img[src], script[src], source[src]")) {
    urls.add(el.getAttribute("src"));
  }
  for (const el of root.querySelectorAll("img[srcset], source[srcset]")) {
    for (const part of el.getAttribute("srcset").split(",")) {
      const candidate = part.trim().split(/\s+/)[0];
      if (candidate) urls.add(candidate);
    }
  }

  for (const raw of urls) {
    if (!raw || /^(mailto|tel|data|javascript):/i.test(raw)) continue;
    if (URL.canParse(raw, SITE) && new URL(raw, SITE).origin === SITE) checked++;
    const problem = resolve(raw, route);
    if (problem) fail(route, problem);
  }

  for (const a of root.querySelectorAll('a[target="_blank"]')) {
    const rel = a.getAttribute("rel") ?? "";
    if (!rel.includes("noopener") && !rel.includes("noreferrer")) {
      fail(route, `target="_blank" without rel="noopener": ${a.getAttribute("href")}`);
    }
  }
}

if (errors.length) {
  console.error(`✖ Link check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`);
  for (const e of [...new Set(errors)]) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ Link check passed: ${checked} internal URLs across ${pages.size} pages.`);
