/**
 * Renders one structured-data object. The `<` escape stops any string in the data
 * from closing the script tag early; the data is all author-controlled, but the
 * escape costs nothing and removes the whole class of problem.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
