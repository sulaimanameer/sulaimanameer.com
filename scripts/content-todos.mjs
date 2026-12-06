#!/usr/bin/env node
/**
 * Lists the TODO markers left in /content, file by file.
 *
 *   pnpm todos            list every TODO, published files first
 *   pnpm todos --strict   also exit 1 if a published (non-draft) file has any TODO
 *
 * Drafts (`draft: true`) only appear in `pnpm dev`, so their TODOs never ship.
 * A TODO in a published file will be on the live site (or in its frontmatter).
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = "content";
const strict = process.argv.includes("--strict");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith(".mdx") ? [full] : [];
  });
}

const files = walk(ROOT).map((file) => {
  const text = readFileSync(file, "utf8");
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const draft = /^draft:\s*true\b/m.test(frontmatter);
  const todos = text
    .split("\n")
    .map((line, i) => ({ line: i + 1, text: line.trim() }))
    .filter(({ text }) => text.includes("TODO"));
  return { file: relative(".", file), draft, todos };
});

const withTodos = files
  .filter((f) => f.todos.length)
  .sort((a, b) => Number(a.draft) - Number(b.draft) || a.file.localeCompare(b.file));

if (!withTodos.length) {
  console.log("✓ No TODOs left in /content.");
  process.exit(0);
}

const clip = (s) => (s.length > 110 ? `${s.slice(0, 107)}…` : s);
for (const { file, draft, todos } of withTodos) {
  console.log(`\n${draft ? "draft    " : "PUBLISHED"}  ${file}  (${todos.length})`);
  for (const t of todos) console.log(`  ${String(t.line).padStart(4)}  ${clip(t.text)}`);
}

const published = withTodos.filter((f) => !f.draft);
const total = withTodos.reduce((n, f) => n + f.todos.length, 0);
console.log(
  `\n${total} TODOs in ${withTodos.length} files; ${published.length} published file${
    published.length === 1 ? "" : "s"
  } still ha${published.length === 1 ? "s" : "ve"} some.`,
);

if (strict && published.length) process.exit(1);
