import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DocsLayout, DocsSearch } from "@/components/docs/DocsLayout";
import { docGroups, docs } from "@/lib/docs";
import { seo } from "@/lib/seo";

const title = "Docs — Bifurc documentation";
const description =
  "Setup guides, domain mapping, TLS, proxy rules, protocol references and workflows for Bifurc.";

export const Route = createFileRoute("/docs/")({
  head: () => seo({ title, description, path: "/docs" }),
  component: Docs,
});

/** The path a new user should read, in order. */
const startHere = [
  { slug: "getting-started", step: "Install Bifurc and walk through first launch" },
  { slug: "user-guide", step: "Map a service, capture traffic, save a request" },
  { slug: "workflows", step: "Capture, mock and sync the way teams use it" },
  { slug: "flows", step: "Chain requests into a flow and run it from the terminal" },
  { slug: "agents", step: "Hand the CLI to your AI agent, with guardrails" },
] as const;

function Docs() {
  return (
    <DocsLayout>
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-foreground">Documentation</p>
        <h1 className="font-display mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">
          Everything you need to run Bifurc.
        </h1>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          Setup, protocols, browser-extension workflows and the command line, for the whole app.
        </p>
        <DocsSearch wide className="mt-8" />

        <h2 className="mt-16 text-xl font-semibold">Start here</h2>
        <ol className="mt-5 border-l border-border">
          {startHere.map((item, i) => {
            const doc = docs.find((d) => d.slug === item.slug)!;
            return (
              <li key={item.slug}>
                <Link
                  to="/docs/$slug"
                  params={{ slug: item.slug }}
                  className="group relative -ml-px flex items-baseline gap-4 border-l border-transparent py-3.5 pl-6 transition-colors hover:border-clay-light"
                >
                  <span className="font-mono text-sm text-foreground">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{doc.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{item.step}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 self-center text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            );
          })}
        </ol>

        {docGroups.map((group) => (
          <section key={group} className="mt-14">
            <h2 className="border-b border-border pb-3 text-xl font-semibold">{group}</h2>
            <ul className="divide-y divide-border">
              {docs
                .filter((doc) => doc.group === group)
                .map((doc) => (
                  <li key={doc.slug}>
                    <Link
                      to="/docs/$slug"
                      params={{ slug: doc.slug }}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span>
                        <span className="font-medium transition-colors group-hover:text-foreground">
                          {doc.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                          {doc.description}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 self-center text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsLayout>
  );
}
