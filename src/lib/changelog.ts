export type ChangelogItem = {
  title: string;
  body: string;
};

export type ChangelogRelease = {
  version: string;
  /** ISO date the version was released. Left out for a version that is not out yet. */
  date?: string;
  summary: string;
  items: ChangelogItem[];
};

/** Released versions, newest first. */
export const releases: ChangelogRelease[] = [
  {
    version: "0.8.0",
    summary: "Vaults are removed. Anything an older version left in one can still be exported.",
    items: [
      {
        title: "Vaults are removed",
        body: "Bifurc no longer makes, unseals or reads vaults, and {{vault.SECRET}} is sent as written with a warning. Keep secrets as environment variables, or in your secret manager and run your app through its own command line. {{$jwt}} and webhook signing read their key from an environment variable (JWT_KEY, STRIPE_WEBHOOK_SECRET and the like), and bifurc vault run, jwt mint --key-from-vault and the --vault options are gone.",
      },
      {
        title: "Export what an old vault kept",
        body: "If an older version left a vault in your workspace, the app tells you once and shows Old vaults in the sidebar. Export a local vault's secrets to a .env file with its passphrase, or a linked vault's source, then delete it. From a terminal: bifurc vault list, bifurc vault export and bifurc vault delete.",
      },
    ],
  },
  {
    version: "0.7.2",
    summary: "A maintenance release: updated dependencies, with no new features.",
    items: [
      {
        title: "Updated dependencies",
        body: "The libraries behind the tray icon, the local database, TLS, MCP, zip files, checksums and YAML import are on their current versions. On Windows, the tray icon no longer uses extra CPU after you hover over it.",
      },
    ],
  },
  {
    version: "0.7.1",
    summary: "Free and open source under the AGPL, with no analytics, and everything on GitHub.",
    items: [
      {
        title: "Open source under the GNU AGPL 3.0",
        body: "Bifurc and the Bifurc Companion extension are now licensed under the GNU AGPL 3.0 or later. Anyone, companies included, may use them for free, change them and share them; a changed version that is shared or run for others stays open under the AGPL and keeps the credit to its author. A separate license is available on request.",
      },
      {
        title: "No analytics",
        body: "Bifurc no longer collects usage analytics or sends crash reports. The Settings switch and the build-time keys are gone, and so is the website's analytics and its cookie banner. Crash reports still stay on your computer, for you to attach to an issue.",
      },
      {
        title: "Everything on GitHub",
        body: "The app, the extension and this website moved to github.com/Bifurc, and the site is now bifurc.github.io. Bifurc reads its update manifest from the newest GitHub release, and macOS and Linux update with that release's install script; Windows keeps updating through the Microsoft Store and winget.",
      },
    ],
  },
  {
    version: "0.6.5",
    date: "2026-11-02",
    summary: "Everything is open: the source is public, and releases have moved to GitHub.",
    items: [
      {
        title: "The source is public",
        body: "The app and the Bifurc Companion extension are open on GitHub. Bifurc is free for personal, non-commercial use under the Bifurc license (PolyForm Strict plus permission to change your own copy and to contribute); commercial or enterprise use needs written permission, and redistribution is not allowed. Contributions are welcome under a contributor license agreement. Builds you make yourself send no analytics.",
      },
      {
        title: "Releases moved to the bifurc repository",
        body: "Downloads, checksums and build provenance are on github.com/Bifurc/bifurc (then HarshalKudale/bifurc). Every release has a SHA256SUMS.txt, and gh attestation verify checks a file against the build that made it. Upgrading straight from 0.5.0 or later is supported.",
      },
      {
        title: "Vaults are marked beta, and the moved notice stays closed",
        body: "A permanent notice on the Vaults screen says vaults are unstable and still under development, and that local vaults stay on this device only. Closing the notice that a vault moved off your repository now closes it for every moved vault, for good.",
      },
      {
        title: "HTTPS in the browser without a certificate",
        body: "With the Bifurc Companion extension's toggle on, the fetch, XHR, EventSource and WebSocket calls a page makes over HTTPS are mocked, sent through proxy rules and captured, with HTTPS interception off and no certificate installed. Rules run in Bifurc with their scripts and vault secrets, cookies keep working, and live streams show up in Capture. Page loads, other resources and non-browser clients still need the certificate. Needs Bifurc Companion 1.1.0 and Bifurc 0.6.2 or later.",
      },
      {
        title: "Updates go straight to the newest version",
        body: "Any version updates to the newest in one step, with winget on Windows and chained data migrations. Windows ships through the Microsoft Store, and macOS builds for Apple silicon.",
      },
      {
        title: "Capture and logs",
        body: "Capture explains extension-only HTTPS, docks the detail panel and grays out filters it cannot apply. Dev server output opens in a logs dock with a tab per server, and WebSockets and event streams through the proxy are relayed and captured message by message.",
      },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-10-22",
    summary:
      "Flows, a local mail inbox, webhook requests, and a command line built for AI agents. Bifurc now runs on macOS too.",
    items: [
      {
        title: "Flows",
        body: "Chain saved requests on a canvas. Wire one node's output into the next, branch with If and Condition nodes, loop with Repeat and For each, call MCP tools, read streams and wait for mail. Run a flow from the app or with bifurc flows run, load test it with many instances at once, or build one from captured traffic.",
      },
      {
        title: "Local mail inbox",
        body: "The engine runs an SMTP server on 127.0.0.1:1025. Point your app at it and read what it sent on the new Mail screen, with the sign-in code and the first link picked out to copy or open. Each workspace has its own inbox, kept on your machine. A flow's Mail node waits for the matching mail of its run.",
      },
      {
        title: "Webhook requests",
        body: "A new request type that sends a webhook signed with a secret from a vault, with sample events for Stripe, GitHub and others. Capture opens a temporary Cloudflare tunnel and fills the request from the first real webhook that arrives.",
      },
      {
        title: "A command line built for AI agents",
        body: "One summary line per request, exit codes that say what went wrong, bifurc curl, bifurc wait, named sessions with their own cookies and variables, and bifurc agent init to add a cheat sheet to AGENTS.md or CLAUDE.md. The MCP server covers the same verbs.",
      },
      {
        title: "Guardrails, approvals and locks",
        body: "A workspace's policy.yaml can deny calls, limit hosts or hold a call until a person approves it in the app or the terminal. An item another session is editing is locked against edits, shown with a lock and a Take over button.",
      },
      {
        title: "Dev servers and their logs",
        body: "Services can start, stop and restart your dev servers, with secrets from a vault, a live log with an errors-only filter, and a Logs tab in Capture that finds a request's lines in their output. Free port stops whatever holds one.",
      },
      {
        title: "Faults, record and replay",
        body: "Add latency, error statuses, dropped connections or resets to proxied traffic from the Faults tab of Proxy rules. Record real answers of chosen hosts into a cassette from the Capture toolbar, and replay it later instead of the real hosts.",
      },
      {
        title: "Mock scenarios and contract checks",
        body: "Switch a mock between its scenarios, see its live hit count, serve the workspace's mocks on a port of their own, and check that a mock still matches what the real API answers. Mocks now answer cross-origin pages with CORS headers.",
      },
      {
        title: "Cookies, JWTs and types",
        body: "A Cookies tab in the response shows every cookie with its attributes and decodes JWTs. A Types panel infers TypeScript, Zod, Python or Go types from a request's responses. From the terminal, bifurc jwt mints test tokens and bifurc openapi infer writes an OpenAPI file.",
      },
      {
        title: "Requests and capture",
        body: "Cancel a running request; set its timeout, redirects and certificate checks; keep its last five responses. GraphQL gets a schema explorer and field completion, SOAP fetches a WSDL. Capture can pin exchanges, export them as HAR and copy one as cURL, and the runner exports an HTML report.",
      },
      {
        title: "macOS",
        body: "Bifurc is available for Apple silicon and Intel Macs as a DMG, with a menu-bar icon and the bifurc command on your PATH. Updates install in place.",
      },
      {
        title: "Linux and the interface",
        body: "A tray icon on Linux, the root certificate installed into the system trust store, and ports below 1024 on request. The interface is available in German and Japanese, with more keyboard shortcuts and a window that reopens where you left it.",
      },
      {
        title: "Crash reports",
        body: "With usage analytics on, Bifurc also reports where in its own code it crashed or failed, never what you were working on. The same switch in Settings, under About, turns both off.",
      },
    ],
  },
  {
    version: "0.5.0",
    date: "2026-10-08",
    summary:
      "Three more kinds of request, HTTPS on the proxies' own ports, and a view of which browsers are paired with the app.",
    items: [
      {
        title: "MCP requests",
        body: "Connect to a Model Context Protocol server over stdio or Streamable HTTP, see the tools, prompts and resources it declares, and call them. Saved like any other request, in the app and from the bifurc command.",
      },
      {
        title: "Server-sent events requests",
        body: "Open a text/event-stream connection and watch the events arrive in a searchable stream log.",
      },
      {
        title: "Socket.IO requests",
        body: "Connect to a Socket.IO v3 or v4 server, join a namespace with an optional auth payload, emit events with acknowledgements, and log only the events you choose to listen to.",
      },
      {
        title: "HTTPS on the forward and reverse proxy",
        body: "With the HTTPS toggle on, the reverse proxy serves your .localhost names over TLS and redirects plain HTTP to HTTPS, and the forward proxy's port accepts both TLS and plain proxy clients.",
      },
      {
        title: "Update notices",
        body: "The app looks once a day for a newer version and says so in the footer and in Settings, under About, with the way your install gets it: the Microsoft Store, a winget or Scoop command, or a download. Nothing is installed without you, and the check can be switched off.",
      },
      {
        title: "Connected companions in Settings",
        body: "Settings, under Servers, lists the browser extensions currently connected to the app, with the browser and operating system of each.",
      },
    ],
  },
  {
    version: "0.4.0",
    date: "2026-10-04",
    summary: "Rebuilt as a native app: a Rust interface on a Rust engine, with a Rust CLI.",
    items: [
      {
        title: "Native desktop app, engine and CLI",
        body: "The Electron app and the Node engine are replaced by Rust ones. No bundled browser and no Node runtime.",
      },
      {
        title: "GitHub sign-in and workspace sync",
        body: "Sign in with GitHub to publish a workspace to a repository you own, import it on another machine, and sync a whole workspace at once.",
      },
      {
        title: "Secret vaults",
        body: "Keep secrets sealed behind a passphrase and out of scripts, logs and results. Proxy rules can inject them, and bifurc vault run hands them to a command.",
      },
      {
        title: "The same CLI verbs for everything",
        body: "Mappings, rules, mocks, requests, health checks and vaults all have list, show, create and update, plus the verb that runs or enables them.",
      },
      {
        title: "gRPC reflection and streaming",
        body: "Service and method pickers filled from server reflection, all four call kinds, and live streaming calls.",
      },
      {
        title: "cURL import",
        body: "Paste a cURL command to create a request or a mock.",
      },
      {
        title: "Collection runner results",
        body: "Each result row expands to its response, scripts, logs and tests, and finished runs are kept in history.",
      },
      {
        title: "First-run setup",
        body: "Terms, privacy policy, preferences, HTTPS and proxy ports are set up in stages before the first workspace.",
      },
      {
        title: "Linux packages",
        body: "Bifurc is available for Linux as a .deb, an AppImage and a plain archive.",
      },
      {
        title: "Anonymous usage analytics",
        body: "What kind of thing you did, never its content. One switch in Settings, under About, turns them off.",
      },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-09-08",
    summary: "Packaging and distribution.",
    items: [
      {
        title: "Microsoft Store package",
        body: "Bifurc is packaged for the Microsoft Store, where it installs and updates itself.",
      },
      {
        title: "Terms before the first screen",
        body: "The terms of use are shown and accepted before the app opens for the first time.",
      },
      {
        title: "Fixes",
        body: "App icons are fixed, and the default window size no longer needs scrolling.",
      },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-09-07",
    summary: "A reworked interface.",
    items: [
      {
        title: "Global search",
        body: "Search across the workspace from one place, and search the list of running services.",
      },
      {
        title: "Requests and mocks in single tabs",
        body: "Every kind of request, and every mock, is reached from one tab instead of several.",
      },
      {
        title: "Clearer git actions",
        body: "Sync, revert and history are easier to find and to use.",
      },
      {
        title: "Simpler workspaces and environments",
        body: "Workspaces and environments take fewer steps to set up and switch.",
      },
      {
        title: "Update checker",
        body: "The app checks for a newer version, and settings are gathered in one place.",
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-08-29",
    summary: "The first release.",
    items: [
      {
        title: "Routing and proxying",
        body: ".localhost mappings, proxy rules and traffic capture, with mock-all and save-all from the capture panel.",
      },
      {
        title: "Requests and mocks",
        body: "REST, GraphQL, gRPC and SOAP requests in folders, mocks, and a collection runner that runs a folder in order.",
      },
      {
        title: "Workspace",
        body: "Git-backed workspaces with sync status, themes, tab keyboard shortcuts and folder drag-and-drop.",
      },
    ],
  },
];

export function formatReleaseDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
