import type { ChapterKey } from "@/components/features/ChapterDemos";

/** The features page tells the catalog as six jobs; every feature in feature-catalog.ts sits in one. */
export type FeatureChapter = {
  key: ChapterKey;
  verb: string;
  title: string;
  intro: string;
  color: string;
  slugs: string[];
};

export const featureChapters: FeatureChapter[] = [
  {
    key: "route",
    verb: "Route",
    title: "Every service gets a real name",
    intro:
      "Bifurc finds what is listening on your machine and gives each port a .localhost name, over HTTPS if you want it. It starts your dev servers and tells you when one falls over.",
    color: "var(--clay-light)",
    slugs: [
      "service-discovery",
      "localhost-domain-mapping",
      "tls-interception",
      "dev-servers-and-logs",
      "health-monitoring",
    ],
  },
  {
    key: "watch",
    verb: "Watch",
    title: "See every call, and reroute any of them",
    intro:
      "Point a browser or a tool at the forward proxy and every exchange lands in Capture. Rules can serve a live URL from somewhere else, like your local build, and scripts rewrite requests and responses on the way through.",
    color: "var(--clay-light)",
    slugs: ["traffic-capture", "browser-extension-workflows", "proxy-rules-scripts"],
  },
  {
    key: "mock",
    verb: "Mock & break",
    title: "Answer, break or replay any request",
    intro:
      "Mocks sit in the proxy, so your app keeps calling the real URL. Swap in a fake answer, inject a 503, or replay a cassette of real responses when the service is not there.",
    color: "var(--clay-light)",
    slugs: ["advanced-mocking", "faults-record-replay"],
  },
  {
    key: "chain",
    verb: "Send & chain",
    title: "Every protocol, chained into flows",
    intro:
      "Write REST, GraphQL, gRPC, SOAP, WebSocket, SSE, Socket.IO, MCP and webhook requests side by side, then chain them on a canvas. A flow can even wait for the mail your app sends.",
    color: "var(--clay-light)",
    slugs: ["protocol-support", "flows", "webhook-testing", "local-mail-inbox"],
  },
  {
    key: "automate",
    verb: "Automate",
    title: "The same workspace from a terminal",
    intro:
      "The bifurc command drives everything the app does, with one-line results and exit codes CI understands. AI agents get an MCP server and guardrails you write.",
    color: "var(--clay-light)",
    slugs: ["command-line", "ai-agents"],
  },
  {
    key: "keep",
    verb: "Keep",
    title: "Plain files, real history",
    intro:
      "Environments switch every variable at once, secrets stay in an encrypted vault, an audit log records changes to the workspace, and everything you save is a file in a git workspace you can diff, restore and push to your own repo.",
    color: "var(--clay-light)",
    slugs: ["environment-variables", "git-backed-workspaces"],
  },
];
