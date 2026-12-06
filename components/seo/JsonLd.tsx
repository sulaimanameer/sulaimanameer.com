type Schema = Record<string, unknown>;

/**
 * Renders one or more schema.org objects as a single JSON-LD @graph.
 * `<` is escaped so content can never close the script tag.
 */
export function JsonLd({ schemas }: { schemas: Schema[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": schemas }).replace(
    /</g,
    "\\u003c",
  );
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
