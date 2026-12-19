export const docs = [
  {
    slug: "getting-started",
    group: "Get started",
    title: "Getting Started",
    description: "Install Bifurc, configure routing, and get productive quickly.",
  },
  {
    slug: "features",
    group: "Using Bifurc",
    title: "Feature Reference",
    description: "Feature matrix and protocol support tables for the Bifurc app and extension.",
  },
  {
    slug: "workflows",
    group: "Get started",
    title: "Developer Workflows",
    description:
      "Recommended workflows for capture, mocking, GitHub sync, TLS, and extension-driven usage.",
  },
  {
    slug: "user-guide",
    group: "Get started",
    title: "User Guide",
    description:
      "Detailed feature usage for mappings, requests, mocks, capture, and health checks.",
  },
  {
    slug: "browser-extension",
    group: "Using Bifurc",
    title: "Browser Extension",
    description: "Install and use the companion extension, DevTools panel, and browser workflows.",
  },
  {
    slug: "network-architecture",
    group: "Under the hood",
    title: "Network Architecture",
    description:
      "How the reverse and forward proxies route requests, apply mocks, and avoid proxy loops.",
  },
  {
    slug: "graphql-protocol",
    group: "Protocols",
    title: "GraphQL Support",
    description: "Saved requests, schema workflows, mock matching, and GraphQL execution details.",
  },
  {
    slug: "soap-protocol",
    group: "Protocols",
    title: "SOAP Support",
    description: "WSDL-driven request building, SOAP mocks, and operation-aware workflows.",
  },
  {
    slug: "grpc-protocol",
    group: "Protocols",
    title: "gRPC Support",
    description: "Proto management, server reflection, and unary and streaming calls.",
  },
  {
    slug: "realtime-and-mcp",
    group: "Protocols",
    title: "SSE, Socket.IO and MCP",
    description:
      "Server-sent events, Socket.IO and Model Context Protocol requests: connect, listen, emit and call.",
  },
  {
    slug: "flows",
    group: "Using Bifurc",
    title: "Flows",
    description:
      "Chain saved requests on a canvas, branch and loop, run from the app or the terminal, and load test.",
  },
  {
    slug: "mail-and-webhooks",
    group: "Using Bifurc",
    title: "Mail and Webhooks",
    description:
      "The local SMTP inbox, sign-in codes and links, and signed webhook requests with real-webhook capture.",
  },
  {
    slug: "testing-toolkit",
    group: "Using Bifurc",
    title: "Testing Toolkit",
    description:
      "Dev servers and logs, faults, record and replay, mock scenarios and contract checks, cookies, JWTs and types.",
  },
  {
    slug: "agents",
    group: "Using Bifurc",
    title: "AI Agents and the CLI",
    description:
      "bifurc agent init, exit codes, sessions, policy guardrails, approvals and locks for AI coding agents.",
  },
] as const;

/** Sidebar sections, in order. */
export const docGroups = ["Get started", "Using Bifurc", "Protocols", "Under the hood"] as const;

export type DocSlug = (typeof docs)[number]["slug"];

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}

// Eagerly load every doc's raw markdown content, keyed by slug.
const rawDocs = import.meta.glob("../content/docs/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export function getDocContent(slug: string): string | undefined {
  const entry = Object.entries(rawDocs).find(([path]) => path.endsWith(`/${slug}.md`));
  return entry?.[1];
}

/** The id a heading gets on its page: lowercase words joined by dashes. Shared by the TOC and search. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type DocHeading = { depth: 2 | 3; text: string; id: string };

/** The ## and ### headings of a doc, skipping fenced code, for its table of contents and for search. */
export function getDocHeadings(slug: string): DocHeading[] {
  const content = getDocContent(slug) ?? "";
  const headings: DocHeading[] = [];
  let inFence = false;
  for (const raw of content.split(/\n/)) {
    const line = raw.trimEnd();
    if (line.startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (match) {
      const text = match[2]!.replace(/[`*_]/g, "");
      headings.push({ depth: match[1]!.length as 2 | 3, text, id: headingId(text) });
    }
  }
  return headings;
}
