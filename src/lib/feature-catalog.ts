import {
  Activity,
  Bot,
  Boxes,
  CloudLightning,
  GitBranch,
  Globe,
  Layers,
  Mail,
  MonitorSmartphone,
  Radar,
  Route as RouteIcon,
  Search,
  ServerCog,
  ShieldCheck,
  Sliders,
  TerminalSquare,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { MockScreen } from "@/components/site/AppMockup";

export type FeatureCatalogItem = {
  slug: string;
  icon: LucideIcon;
  title: string;
  /** Search-result title, phrased the way people search; the page H1 keeps `title`. */
  seoTitle: string;
  description: string;
  /** Longer copy used on the feature detail page. */
  detail: string;
  /** The screen of the app illustration that shows this feature. */
  screen: MockScreen;
  /** Concrete jobs this feature does, listed under "When to use it" on the detail page. */
  useCases: string[];
  docSlug: string | null;
};

export const featureCatalog: FeatureCatalogItem[] = [
  {
    slug: "service-discovery",
    icon: Search,
    title: "Service Discovery",
    seoTitle: "Find which process is using a port on localhost",
    description:
      "See the local processes listening on a port, with their PIDs, and map any of them to a name directly.",
    detail:
      "Bifurc lists the processes on your machine that are listening on a port, with the process name and PID behind each one and whether it already has a mapping. Instead of hunting down which service owns port 4000, you get a live list and can turn any entry into a .localhost mapping from the same screen.",
    screen: "services",
    useCases: [
      "Find out which process is holding a port before you start another server on it.",
      "Map a service you just started without looking up its port.",
      "See at a glance which of your running services still have no name.",
    ],
    docSlug: "user-guide",
  },
  {
    slug: "localhost-domain-mapping",
    icon: Globe,
    title: "Localhost Domain Mapping",
    seoTitle: "Custom .localhost domains without editing the hosts file",
    description:
      "Map *.localhost names to local services. They resolve to your machine already, so there is no hosts file to edit.",
    detail:
      "Give every service a memorable name, api.localhost instead of localhost:3000, without touching a hosts file. Bifurc's reverse proxy serves the names and sends each one to its target. Mappings are saved in the workspace, so they travel with the rest of your setup and work the same way on every machine that imports it.",
    screen: "mappings",
    useCases: [
      "Stop remembering which port each app runs on and reach every one by name.",
      "Test cookies, CORS and redirects across subdomains such as app.localhost and api.localhost.",
      "Share one setup with your team so everyone uses the same local URLs.",
    ],
    docSlug: "network-architecture",
  },
  {
    slug: "proxy-rules-scripts",
    icon: RouteIcon,
    title: "Proxy Rules & Scripts",
    seoTitle: "Local proxy rules to redirect and rewrite HTTP traffic",
    description:
      "Serve any URL from somewhere else, like your local build, without changing it, and rewrite requests or responses in flight with scripts.",
    detail:
      "Match exact URLs or regular expressions, send the traffic to a mapping or an external target, and run a script on the request before it is forwarded or on the response before it is returned. Rules apply as soon as they are saved; there is no proxy config file to write.",
    screen: "proxy-rules",
    useCases: [
      "Load a live page's JavaScript and CSS from your local dev server, with the page still on its real URL.",
      "Send a production or staging URL to the build running on your machine.",
      "Add, remove or rewrite a header on every matching request without touching the app.",
      "Patch a response body to try a fix before the backend change ships.",
    ],
    docSlug: "network-architecture",
  },
  {
    slug: "protocol-support",
    icon: Layers,
    title: "REST, GraphQL, gRPC, SOAP, WebSocket, SSE, Socket.IO and MCP",
    seoTitle: "API client for REST, GraphQL, gRPC, SOAP, WebSocket and MCP",
    description:
      "Write, save and organize requests across the protocols real local integration work uses, and run a folder of them at once.",
    detail:
      "One client for every protocol your services speak: REST with cURL import, GraphQL with a schema explorer and field completion, SOAP built from a fetched WSDL, gRPC from proto files or server reflection including streaming, WebSocket connections, and signed webhooks. Open server-sent event streams, Socket.IO namespaces with acknowledgements, and Model Context Protocol servers over stdio or Streamable HTTP, and call their tools. Requests have pre-request and post-response scripts and tests, a Cookies tab that decodes JWTs, and a Types panel that writes TypeScript, Zod, Python or Go types from their responses. A folder can be run as a whole, with an HTML report.",
    screen: "requests",
    useCases: [
      "Test a gRPC service and the REST gateway in front of it from the same workspace.",
      "Call an MCP server's tools while you build it, over stdio or Streamable HTTP.",
      "Watch an SSE stream or a Socket.IO namespace and emit events with acknowledgements.",
    ],
    docSlug: "realtime-and-mcp",
  },
  {
    slug: "traffic-capture",
    icon: Radar,
    title: "Traffic Capture",
    seoTitle: "Capture and inspect HTTP traffic on localhost",
    description:
      "Inspect proxied traffic with full request and response detail, and save any exchange as a request or a mock.",
    detail:
      "Watch every exchange that passes through the proxy with its headers, payload and response. Filter by type, pin the ones you want to keep, and turn any captured exchange into a saved request or a mock, copy it as cURL, or export a selection as HAR. A Logs tab shows the lines your dev servers printed while handling a request.",
    screen: "capture",
    useCases: [
      "See exactly what your frontend sent when a request fails.",
      "Save a real request from the browser and replay it while you change the backend.",
      "Turn a captured response into a mock so you can keep working offline.",
    ],
    docSlug: "workflows",
  },
  {
    slug: "advanced-mocking",
    icon: Boxes,
    title: "Advanced Mocking",
    seoTitle: "Local API mock server for REST, SSE and streaming responses",
    description:
      "Answer a call yourself: replace the status, headers, body or timing of a response, including streamed ones.",
    detail:
      "Stand in for an endpoint your backend has not shipped yet, or reproduce a failure you need to handle. A mock can replace just the status, just the body, some headers or the delay, and leave the rest of the real response alone. Mocks support variables, regex matching, server-sent events and chunked streaming, and can be created from a cURL command or from captured traffic. Switch a mock between scenarios, watch its hit count, serve the workspace's mocks on a port of their own, and check that each one still matches the real API. Cross-origin pages get CORS headers on every mocked answer.",
    screen: "mocks",
    useCases: [
      "Build a frontend against an endpoint the backend has not shipped yet.",
      "Reproduce a 500 or a slow response on demand.",
      "Change one field in a real response and leave the rest untouched.",
    ],
    docSlug: "workflows",
  },
  {
    slug: "flows",
    icon: Workflow,
    title: "Flows",
    seoTitle: "Chain API requests into visual test flows",
    description:
      "Chain saved requests on a canvas, pass values between them, branch on the answer, and run the whole flow at once.",
    detail:
      "A flow is a graph of saved requests and the steps between them. Wire a value from one response into the next request, branch with If and Condition nodes, loop with Repeat and For each, read a stream, call an MCP tool, or wait for the mail your app sends. Run a flow in the app and watch each node turn green, run it from the terminal with one line per step, or load test it with many instances at once. A flow can also be built from captured traffic, or written as a short list of YAML steps.",
    screen: "flows",
    useCases: [
      "Test a sign-up from the first request to the confirmation mail.",
      "Log in once and reuse the token in every request after it.",
      "Load test a checkout path with a hundred instances at once.",
    ],
    docSlug: "flows",
  },
  {
    slug: "local-mail-inbox",
    icon: Mail,
    title: "Local Mail Inbox",
    seoTitle: "Local SMTP server to test emails on localhost",
    description:
      "A local SMTP server catches the mail your app sends, with sign-in codes and links picked out to copy.",
    detail:
      "The engine listens for SMTP on 127.0.0.1:1025, with no login and no TLS. Point your app's mail settings at it, and every message it sends shows up on the Mail screen instead of in someone's inbox: sender, recipient, the text and HTML bodies, and the first sign-in code and link, ready to copy or open. Each workspace keeps its own inbox on your machine, never in its repository. From the terminal, bifurc mail last --otp prints the code your app just sent, and a flow's Mail node waits for it.",
    screen: "mail",
    useCases: [
      "Test sign-up and password-reset mails without a real mailbox.",
      "Copy the one-time code your app just sent into the form you are testing.",
      "Check an email's HTML before it goes to real customers.",
    ],
    docSlug: "mail-and-webhooks",
  },
  {
    slug: "webhook-testing",
    icon: Webhook,
    title: "Webhook Testing",
    seoTitle: "Send and capture signed webhooks locally",
    description:
      "Send signed webhooks from Stripe, GitHub and other samples, or capture a real one and send it again.",
    detail:
      "A webhook request sends an event to your local endpoint, signed with a secret from one of your vaults the way the provider signs it, so your signature check runs for real. Start from a sample event for Stripe, GitHub and others, or press Capture: Bifurc opens a temporary Cloudflare tunnel, gives you a public address to paste into the provider, and fills the request from the first webhook that arrives, headers and raw body included.",
    screen: "requests",
    useCases: [
      "Test your Stripe webhook handler without a real payment.",
      "Capture one real GitHub push event and replay it while you fix the handler.",
      "Check that your endpoint rejects a webhook with a bad signature.",
    ],
    docSlug: "mail-and-webhooks",
  },
  {
    slug: "dev-servers-and-logs",
    icon: ServerCog,
    title: "Dev Servers & Logs",
    seoTitle: "Run local dev servers and search their logs",
    description:
      "Start, stop and restart your dev servers from the Services screen, and follow their logs live.",
    detail:
      "Define each dev server once, with its command, folder, port and the vault its secrets come from, and start, stop or restart it from the Services screen or the terminal. Its output streams into a live log you can search or narrow to errors and warnings, and the Logs tab in Capture finds the lines a server printed while it handled a given request. When a port is taken, Free port shows what holds it and stops it.",
    screen: "services",
    useCases: [
      "Start the API, the worker and the front end with one command.",
      "Find the stack trace behind the 500 you just captured.",
      "Stop the stray process that still holds port 3000.",
    ],
    docSlug: "testing-toolkit",
  },
  {
    slug: "faults-record-replay",
    icon: CloudLightning,
    title: "Faults, Record & Replay",
    seoTitle: "Inject latency and errors, record and replay API traffic",
    description:
      "Slow down or break proxied traffic on purpose, and record real answers to replay when the service is not there.",
    detail:
      "A fault rule adds latency, answers with an error status, drops the connection or resets it, for every request to a host or path, or for a share of them. Add and clear faults from the Faults tab of Proxy rules; the footer shows when any are active. Recording saves the real answers of chosen hosts into a cassette in the workspace, with secrets masked, and replay serves that cassette instead of the real hosts, so a test run does not depend on a third-party API being up.",
    screen: "proxy-rules",
    useCases: [
      "See how your app behaves when the payments API answers 503 three times in ten.",
      "Check that a slow dependency triggers your timeout and retry.",
      "Run tests against recorded answers when the real API is rate-limited or offline.",
    ],
    docSlug: "testing-toolkit",
  },
  {
    slug: "ai-agents",
    icon: Bot,
    title: "Built for AI Agents",
    seoTitle: "API testing CLI and MCP server for AI coding agents",
    description:
      "A command line and MCP server an AI agent can drive, with guardrails, approvals and locks you control.",
    detail:
      "bifurc agent init adds a short cheat sheet to AGENTS.md or CLAUDE.md so a coding agent knows how to send your saved requests, read captured traffic, wait for a service and check its mocks. Each agent can work in a named session with its own cookies and variables. A policy file in the workspace blocks calls, limits the hosts an agent may reach, or holds a call until you approve it in the app. An item someone is editing is locked against everyone else, so two agents, or an agent and you, never overwrite each other.",
    screen: "requests",
    useCases: [
      "Let a coding agent run your saved requests to check its own change.",
      "Keep agents away from production with one deny rule.",
      "Approve or deny an agent's DELETE from a dialog in the app.",
    ],
    docSlug: "agents",
  },
  {
    slug: "browser-extension-workflows",
    icon: MonitorSmartphone,
    title: "Browser Extension Workflows",
    seoTitle: "Browser DevTools extension to capture and mock requests",
    description:
      "Toggle browser proxying, review traffic in a DevTools tab, and send real requests or mocks into Bifurc.",
    detail:
      "The companion browser extension lets you toggle proxy routing, review live traffic in a Bifurc DevTools tab, and turn real page requests into saved requests or mocks in the desktop app. It talks to the engine on your own machine.",
    screen: "capture",
    useCases: [
      "Switch the browser's proxy on and off without opening system settings.",
      "Review the traffic of the page you are on in a Bifurc tab in DevTools.",
      "Turn a request from a real page into a saved request or a mock in one step.",
    ],
    docSlug: "browser-extension",
  },
  {
    slug: "tls-interception",
    icon: ShieldCheck,
    title: "TLS Interception",
    seoTitle: "HTTPS interception and local HTTPS for .localhost",
    description:
      "Generate or import a root certificate so HTTPS traffic through the forward proxy can be captured, mocked and rewritten.",
    detail:
      "Bifurc generates a root certificate on your machine, or uses one you import, and can add it to your trusted roots. With HTTPS interception on, traffic through the forward proxy is decrypted locally so rules, mocks and capture apply to it just as they do to plain HTTP. The HTTPS toggle also makes the proxies speak TLS on their own ports: your .localhost names are served over HTTPS, with plain HTTP redirected. The certificate and its key never leave your computer.",
    screen: "proxy-rules",
    useCases: [
      "Inspect HTTPS calls your app makes to third-party APIs.",
      "Mock or rewrite responses from an HTTPS endpoint.",
      "Serve your .localhost names over HTTPS to test secure cookies and HTTPS-only browser features.",
    ],
    docSlug: "network-architecture",
  },
  {
    slug: "command-line",
    icon: TerminalSquare,
    title: "Command Line",
    seoTitle: "API testing CLI for the terminal and CI",
    description:
      "Drive the same engine from a terminal or CI with the bifurc command: same workspace, same verbs, JSON output.",
    detail:
      "The bifurc command talks to the same engine as the desktop app, and starts one if none is running. Mappings, rules, mocks, requests, health checks and vaults all have the same verbs: list, show, create, update, and the one that runs or enables them. Each result fits on one line, or comes as JSON, and the exit code says what went wrong: a failed test, a usage error, a missing item, the network, or a workspace policy. bifurc curl runs a curl command through the engine, bifurc wait blocks until a service is ready, and bifurc setup finishes the first run without the app, so it fits in a script, a pipeline or an AI agent's hands.",
    screen: "requests",
    useCases: [
      "Send saved requests from CI and fail the build when their tests fail.",
      "Check that every local service is healthy before a test run.",
      "Start a dev server with secrets from a vault passed in as environment variables.",
    ],
    docSlug: "agents",
  },
  {
    slug: "environment-variables",
    icon: Sliders,
    title: "Environments & Vaults (beta)",
    seoTitle: "API environment variables and encrypted secret vaults",
    description:
      "Reuse variables across requests, mocks and health checks, and keep secrets sealed behind a passphrase.",
    detail:
      "Define variables once per environment and use them in requests, mocks, health checks and every protocol tab; built-in randomizers generate IDs, emails or timestamps for test data. Secrets go in a vault that is encrypted with a passphrase only you know, and are referenced like any other variable. From the terminal, a vault can hand its secrets to a command as environment variables. **Beta:** Vaults are in beta: unstable and still under development, and how they store data may change. Local vaults stay on this device only. Keep your own copy of any secret you store.",
    screen: "environments",
    useCases: [
      "Switch the same requests between local, staging and production.",
      "Generate fresh IDs, emails and timestamps for test data.",
      "Keep API keys out of saved requests, captured traffic and exports.",
    ],
    docSlug: "user-guide",
  },
  {
    slug: "health-monitoring",
    icon: Activity,
    title: "Health Monitoring",
    seoTitle: "Health checks for local services",
    description: "Track whether your services answer, from the app's health bar or from a script.",
    detail:
      "Add a health check for each service and see at a glance which ones answer and how quickly, without switching to a terminal to find out something is down. The same checks run from the command line, where a failing one sets the exit code.",
    screen: "healthbar",
    useCases: [
      "Notice that a dependency went down before you spend time debugging your own code.",
      "See how quickly each local service answers.",
      "Gate a script on every service being up, using the exit code.",
    ],
    docSlug: "user-guide",
  },
  {
    slug: "git-backed-workspaces",
    icon: GitBranch,
    title: "Git-Backed Workspaces",
    seoTitle: "Git-backed API workspaces with GitHub sync",
    description:
      "Everything you save is a file with history. Sign in with GitHub to publish a workspace or import one.",
    detail:
      "Your mappings, proxy rules, requests, mocks and environments are files in a workspace with git history, so you can see what changed, publish it, or revert it. Signing in with GitHub is optional: when you do, Bifurc can publish a workspace to a new repository you own, private by default, and import it on another machine, without pasting a remote URL or managing a token yourself.",
    screen: "workspace",
    useCases: [
      "Review and revert a change to a mock or rule like any other change in git.",
      "Move your whole setup to a new machine by importing the workspace.",
      "Share mappings, mocks and requests with your team through a GitHub repository you own.",
    ],
    docSlug: "workflows",
  },
];

export function getFeature(slug: string) {
  return featureCatalog.find((feature) => feature.slug === slug);
}
