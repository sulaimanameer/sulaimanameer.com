import * as runtime from "react/jsx-runtime";
import type { ComponentType, ReactNode } from "react";
import { mdxComponents } from "./MDXComponents";

type MDXProps = { components?: Record<string, ComponentType<never>> };

/** Velite compiles MDX to a function body; evaluate it with the JSX runtime. */
function getMDXComponent(code: string): (props: MDXProps) => ReactNode {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
}

/**
 * Renders compiled MDX from a Velite `s.mdx()` field. Server-only: the content
 * is evaluated at build time and ships as static HTML.
 */
export function MDXContent({
  code,
  components,
  className = "",
}: {
  code: string;
  components?: Record<string, ComponentType<never>>;
  className?: string;
}) {
  const render = getMDXComponent(code);
  return (
    <div className={`prose-site prose ${className}`}>
      {render({ components: { ...mdxComponents, ...components } })}
    </div>
  );
}
