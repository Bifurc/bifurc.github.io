import { createFileRoute } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/components/site/MarkdownContent";
import tosContent from "@/content/docs/tos.md?raw";
import { seo } from "@/lib/seo";

const title = "Terms of Use — Bifurc";
const description =
  "Terms covering licensing, acceptable use, GitHub sign-in, paid versions, and liability limits.";

export const Route = createFileRoute("/tos")({
  head: () => seo({ title, description, path: "/tos", type: "article" }),
  component: TosPage,
});

function TosPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16">
      <article className="panel max-w-3xl rounded-lg p-6 md:p-8">
        <div className="mb-8 border-b border-border pb-6">
          <p className="text-sm font-medium text-muted-foreground">Terms of Use</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <div className="space-y-5">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {tosContent}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
