import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { DownloadCta } from "@/components/site/DownloadCta";
import { markdownComponents } from "@/components/site/MarkdownContent";
import { comparisons, getComparison, getComparisonContent } from "@/lib/compare";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/compare/$slug")({
  loader: ({ params }) => {
    const comparison = getComparison(params.slug);
    const content = getComparisonContent(params.slug);
    if (!comparison || content === undefined) {
      throw notFound();
    }
    return { comparison, content };
  },
  head: ({ loaderData, params }) => {
    const title = loaderData ? loaderData.comparison.seoTitle : "Compare Bifurc";
    const description = loaderData?.comparison.description ?? "How Bifurc compares.";
    return seo({ title, description, path: `/compare/${params.slug}`, type: "article" });
  },
  component: ComparisonDetail,
});

function ComparisonDetail() {
  const { comparison, content } = Route.useLoaderData();
  const others = comparisons.filter((c) => c.slug !== comparison.slug);

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16">
      <article className="panel rounded-lg p-6 md:p-8">
        <p className="mb-6 text-sm font-medium text-muted-foreground">Compare</p>
        <div className="space-y-5">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {content}
          </ReactMarkdown>
        </div>
      </article>

      <div className="mt-10 panel rounded-lg p-8 text-center">
        <h2 className="text-xl font-semibold tracking-tight">Try Bifurc on your own stack</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          Free, with every feature included and no account needed.
        </p>
        <div className="mt-7 flex justify-center">
          <DownloadCta centered />
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-8 text-sm">
        <p className="text-xs text-muted-foreground">More comparisons</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                to="/compare/$slug"
                params={{ slug: other.slug }}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Bifurc vs {other.name} &rarr;
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
