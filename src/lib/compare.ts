export const comparisons = [
  {
    slug: "postman",
    name: "Postman",
    seoTitle: "Bifurc vs Postman: a free, local-first Postman alternative",
    description:
      "Compare Bifurc and Postman: a free API client with no account or seat limit, plus localhost domains, traffic capture and mocks matched on real traffic.",
  },
  {
    slug: "fiddler",
    name: "Fiddler",
    seoTitle: "Bifurc vs Fiddler: a free Fiddler alternative with an API client",
    description:
      "Compare Bifurc and Fiddler: HTTPS capture, mocks and rewrite rules, plus localhost domains and a REST, GraphQL, gRPC, SOAP and WebSocket client.",
  },
  {
    slug: "charles",
    name: "Charles Proxy",
    seoTitle: "Bifurc vs Charles Proxy: a free Charles alternative",
    description:
      "Compare Bifurc and Charles Proxy: Map Local, Map Remote, Rewrite and SSL Proxying equivalents, plus localhost domains and a multi-protocol API client.",
  },
] as const;

export function getComparison(slug: string) {
  return comparisons.find((comparison) => comparison.slug === slug);
}

const rawComparisons = import.meta.glob("../content/compare/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export function getComparisonContent(slug: string): string | undefined {
  return rawComparisons[`../content/compare/${slug}.md`];
}
