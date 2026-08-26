/**
 * Renders a JSON-LD block. Server-rendered so structured data is present in
 * the initial HTML response rather than injected on the client.
 */
export function JsonLd({ data, id }: { data: object | object[]; id?: string }) {
  return (
    <script
      type="application/ld+json"
      id={id}
      // Content is authored by us, not user input; escaped for safety anyway.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
