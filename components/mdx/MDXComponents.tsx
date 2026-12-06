import type { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Callout } from "./Callout";

type MDXComponents = Record<string, (props: never) => ReactNode>;

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Headings link to themselves so sections can be shared. */
function heading(Tag: "h2" | "h3" | "h4") {
  function Heading({ id, children, ...props }: ComponentProps<"h2">) {
    return (
      <Tag id={id} className="group scroll-mt-24" {...props}>
        {id ? (
          <a href={`#${id}`} className="heading-anchor">
            {children}
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  }
  Heading.displayName = Tag;
  return Heading;
}

/**
 * Markdown images. The content build adds width/height (rehype-image-size), so
 * they render through next/image. A Markdown title becomes the caption:
 * ![Alt text](/images/x.jpg "Caption")
 */
function MdxImage({ src, alt = "", title, width, height }: ComponentProps<"img">) {
  if (typeof src !== "string" || !width || !height) {
    throw new Error(`MDX image is missing src or dimensions: ${String(src)}`);
  }
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        sizes="(min-width: 768px) 42rem, calc(100vw - 2rem)"
        className="mx-auto h-auto max-h-[85vh] w-auto rounded-xl"
      />
      {title ? <figcaption>{title}</figcaption> : null}
    </figure>
  );
}

export const mdxComponents = {
  a: Anchor,
  h2: heading("h2"),
  h3: heading("h3"),
  h4: heading("h4"),
  img: MdxImage,
  Callout,
} satisfies MDXComponents;
