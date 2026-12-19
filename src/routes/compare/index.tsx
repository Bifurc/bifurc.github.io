import { createFileRoute, Link } from "@tanstack/react-router";
import { comparisons } from "@/lib/compare";
import { seo } from "@/lib/seo";

const title = "Bifurc vs Postman, Fiddler and Charles — free alternatives compared";
const description =
  "How Bifurc compares with Postman, Fiddler and Charles Proxy: what each does best, and where a free local proxy, API client and mock server fits.";

export const Route = createFileRoute("/compare/")({
  head: () => seo({ title, description, path: "/compare" }),
  component: Compare,
});

function Compare() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-muted-foreground">Compare</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          How Bifurc compares
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Bifurc is an API client, a debugging proxy and a mock server for the services on your
          machine, in one free app. Here is how it lines up against the tools it most often
          replaces, including where they are the better choice.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
        {comparisons.map((comparison) => (
          <Link
            key={comparison.slug}
            to="/compare/$slug"
            params={{ slug: comparison.slug }}
            className="group bg-surface p-6 transition-colors hover:bg-accent"
          >
            <h2 className="text-base font-medium group-hover:underline">
              Bifurc vs {comparison.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {comparison.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
