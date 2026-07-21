/** Injecte un bloc JSON-LD de façon sûre (échappe les `<` pour éviter les injections XSS). */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
