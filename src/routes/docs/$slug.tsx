import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsLayout, TableOfContents } from "@/components/docs/DocsLayout";
import { markdownComponents } from "@/components/site/MarkdownContent";
import { docs, getDoc, getDocContent, getDocHeadings } from "@/lib/docs";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const docItem = getDoc(params.slug);
    const content = getDocContent(params.slug);
    if (!docItem || content === undefined) {
      throw notFound();
    }
    return { docItem, content };
  },
  head: ({ loaderData, params }) => {
    const title = loaderData ? `${loaderData.docItem.title} — Bifurc docs` : "Bifurc docs";
    const description = loaderData?.docItem.description ?? "Bifurc documentation.";
    return seo({ title, description, path: `/docs/${params.slug}`, type: "article" });
  },
  component: DocDetail,
});

function DocDetail() {
  const { docItem, content } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const headings = getDocHeadings(slug);

  const index = docs.findIndex((d) => d.slug === slug);
  const previousDoc = index > 0 ? docs[index - 1] : null;
  const nextDoc = index >= 0 && index < docs.length - 1 ? docs[index + 1] : null;

  return (
    <DocsLayout current={slug} aside={<TableOfContents headings={headings} />}>
      <article className="max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground"
        >
          <Link to="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <span>/</span>
          <span>{docItem.group}</span>
        </nav>
        <div className="space-y-5">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {content}
          </ReactMarkdown>
        </div>
      </article>

      <div className="mt-16 grid max-w-3xl gap-3 sm:grid-cols-2">
        {previousDoc ? (
          <Link
            to="/docs/$slug"
            params={{ slug: previousDoc.slug }}
            className="group rounded-xl border border-border p-5 transition-colors hover:border-clay/60"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5" /> Previous
            </span>
            <span className="mt-1.5 block font-medium group-hover:text-foreground">
              {previousDoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
        {nextDoc ? (
          <Link
            to="/docs/$slug"
            params={{ slug: nextDoc.slug }}
            className="group rounded-xl border border-border p-5 text-right transition-colors hover:border-clay/60"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
              Next <ArrowRight className="size-3.5" />
            </span>
            <span className="mt-1.5 block font-medium group-hover:text-foreground">
              {nextDoc.title}
            </span>
          </Link>
        ) : null}
      </div>
    </DocsLayout>
  );
}
