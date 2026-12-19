import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { IS_PREVIEW, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { NotFound } from "@/components/site/NotFound";
import {
  APP_VERSION,
  CHROME_EXTENSION_URL,
  FIREFOX_EXTENSION_URL,
  MICROSOFT_STORE_URL,
  RELEASES_REPO_URL,
} from "@/lib/site";

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bifurc — free Postman alternative with a proxy and mocks built in" },
      {
        name: "description",
        content:
          "One free, native app for your API client, proxy, mock server, traffic capture and mail inbox. Retire Postman, Charles and WireMock. No account, no cloud, no seat limits.",
      },
      ...(IS_PREVIEW ? [{ name: "robots", content: "noindex" }] : []),
      { name: "theme-color", content: "#0e1012" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: OG_IMAGE.url },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE.url },
      { name: "twitter:image:alt", content: OG_IMAGE.alt },
      {
        // Organization + sameAs tells search engines "Bifurc" is a product, not a misspelling of "bifurcation".
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/android-chrome-512x512.png`,
              sameAs: [
                MICROSOFT_STORE_URL,
                CHROME_EXTENSION_URL,
                FIREFOX_EXTENSION_URL,
                RELEASES_REPO_URL,
              ],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: SITE_URL,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              url: SITE_URL,
              image: OG_IMAGE.url,
              applicationCategory: "DeveloperApplication",
              applicationSubCategory: "Local development proxy and API client",
              operatingSystem: "Windows, macOS, Linux",
              softwareVersion: APP_VERSION,
              downloadUrl: `${SITE_URL}/download`,
              installUrl: MICROSOFT_STORE_URL,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              keywords:
                "API client, mock server, localhost proxy, local development proxy, HTTPS localhost, custom localhost domains, traffic capture, HTTP debugging proxy, API testing, API mocking, REST client, GraphQL client, gRPC client, SOAP client, WebSocket client, SSE, Socket.IO, MCP client, webhook testing, local SMTP server, API flows, load testing, CLI for AI agents, Postman alternative",
              featureList: [
                "Custom *.localhost domains with HTTPS",
                "Forward proxy with rules, scripts and HTTPS interception",
                "Traffic capture with HAR export",
                "API mocking with scenarios and contract checks",
                "REST, GraphQL, gRPC, SOAP, WebSocket, SSE, Socket.IO, MCP and webhook requests",
                "Flows that chain requests, with load testing",
                "Local SMTP mail inbox",
                "Dev servers with live logs",
                "Fault injection, record and replay",
                "Encrypted secret vaults",
                "Git-backed workspaces with GitHub sync",
                "CLI and MCP server for AI agents",
              ],
              publisher: { "@id": `${SITE_URL}/#organization` },
              description:
                "One free, native app for API work: an API client, proxy, mock server, traffic capture and mail inbox, with custom *.localhost domains over HTTPS, flows, and REST, GraphQL, gRPC, SOAP, WebSocket, SSE, Socket.IO, MCP and webhook requests.",
            },
          ],
        },
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Scroll reveals hide content only when scripts run, so the page still reads without them. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
