import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "image-size";
import { visit } from "unist-util-visit";
import type { Root, Element } from "hast";

/**
 * Adds intrinsic width/height to <img> elements whose src points into /public,
 * so MDX images can render through next/image without layout shift.
 * A missing image fails the content build instead of shipping a broken link.
 */
export function rehypeImageSize({ publicDir = "public" }: { publicDir?: string } = {}) {
  return (tree: Root) => {
    // A paragraph holding only an image becomes the bare image, so the MDX `img`
    // component can render a <figure> without nesting it inside a <p>.
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "p" || !parent || index === undefined) return;
      const meaningful = node.children.filter((c) => !(c.type === "text" && c.value.trim() === ""));
      if (
        meaningful.length === 1 &&
        meaningful[0].type === "element" &&
        meaningful[0].tagName === "img"
      ) {
        parent.children[index] = meaningful[0];
      }
    });

    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "img") return;
      const src = node.properties?.src;
      if (typeof src !== "string" || !src.startsWith("/")) return;
      if (node.properties.width && node.properties.height) return;

      const file = join(process.cwd(), publicDir, decodeURIComponent(src));
      if (!existsSync(file)) {
        throw new Error(`Image not found: ${src} (looked for ${file})`);
      }
      const { width, height } = imageSize(readFileSync(file));
      node.properties.width = width;
      node.properties.height = height;
    });
  };
}
