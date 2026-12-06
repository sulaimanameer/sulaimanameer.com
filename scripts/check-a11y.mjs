#!/usr/bin/env node
/**
 * Static accessibility checks over the production build (run `pnpm build` first,
 * or `pnpm test`). Complements Lighthouse/axe, which only see the pages you audit.
 *
 * For every prerendered page:
 *   - <html lang> is set
 *   - exactly one <main id="main">, plus a banner <header>, a <footer> and a labelled <nav>
 *   - the skip link exists and points at an element on the page
 *   - every <img> has an alt attribute (alt="" only for decorative images)
 *   - every link and button has an accessible name
 *   - headings do not skip levels (h2 → h4)
 *   - ids are unique
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { parse } from "node-html-parser";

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

const pages = walk(APP_DIR)
  .filter((f) => f.endsWith(".html"))
  .map((file) => {
    const rel = relative(APP_DIR, file)
      .split(sep)
      .join("/")
      .replace(/\.html$/, "");
    return { file, route: rel === "index" ? "/" : `/${rel}` };
  })
  .filter(({ route }) => !SKIP.has(route));

const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

/** Text a screen reader would announce for an element (approximation). */
function accessibleName(el, root) {
  const label = el.getAttribute("aria-label")?.trim();
  if (label) return label;
  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    const text = labelledBy
      .split(/\s+/)
      .map((id) => root.getElementById(id)?.text.trim() ?? "")
      .join(" ")
      .trim();
    if (text) return text;
  }
  const clone = parse(el.innerHTML);
  for (const hidden of clone.querySelectorAll('[aria-hidden="true"]')) hidden.remove();
  const imgAlts = clone
    .querySelectorAll("img[alt], svg title")
    .map((n) => (n.tagName === "IMG" ? n.getAttribute("alt") : n.text))
    .join(" ");
  return `${clone.text} ${imgAlts}`.replace(/\s+/g, " ").trim() || el.getAttribute("title") || "";
}

for (const { file, route } of pages) {
  const root = parse(readFileSync(file, "utf8"));

  if (!root.querySelector("html")?.getAttribute("lang")) fail(route, "<html> has no lang");

  // Landmarks
  const mains = root.querySelectorAll("main");
  if (mains.length !== 1) fail(route, `expected one <main>, found ${mains.length}`);
  else if (mains[0].getAttribute("id") !== "main") fail(route, '<main> should have id="main"');
  if (!root.querySelector("header")) fail(route, "no <header>");
  if (!root.querySelector("footer")) fail(route, "no <footer>");
  for (const nav of root.querySelectorAll("nav")) {
    if (!nav.getAttribute("aria-label") && !nav.getAttribute("aria-labelledby")) {
      fail(route, "<nav> without aria-label");
    }
  }

  // Skip link
  const skip = root.querySelector('a[href^="#"]');
  const target = skip?.getAttribute("href")?.slice(1);
  if (!skip || !/skip/i.test(skip.text)) fail(route, "first in-page link is not a skip link");
  else if (!root.getElementById(target)) fail(route, `skip link target #${target} not found`);

  // Images
  for (const img of root.querySelectorAll("img")) {
    if (img.getAttribute("alt") === undefined) {
      fail(route, `<img> without alt: ${img.getAttribute("src")?.slice(0, 80)}`);
    }
  }

  // Names for links and buttons
  for (const el of root.querySelectorAll("a[href], button")) {
    if (!accessibleName(el, root)) {
      fail(
        route,
        `<${el.tagName.toLowerCase()}> with no accessible name: ${el.outerHTML.slice(0, 100)}`,
      );
    }
  }

  // Heading order
  let previous = 0;
  for (const h of root.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
    const level = Number(h.tagName[1]);
    if (previous && level > previous + 1) {
      fail(route, `heading level skips from h${previous} to h${level}: "${h.text.trim()}"`);
    }
    previous = level;
  }

  // Unique ids
  const seen = new Set();
  for (const el of root.querySelectorAll("[id]")) {
    const id = el.getAttribute("id");
    if (seen.has(id)) fail(route, `duplicate id="${id}"`);
    seen.add(id);
  }
}

if (errors.length) {
  console.error(
    `✖ Accessibility check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`,
  );
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ Accessibility check passed for ${pages.length} pages.`);
