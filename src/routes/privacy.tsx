import { createFileRoute } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/components/site/MarkdownContent";
import privacyContent from "@/content/docs/privacy.md?raw";
import { seo } from "@/lib/seo";

const title = "Privacy Policy — Bifurc";
const description =
  "What stays on your device, what Bifurc connects to and why, and how GitHub sign-in works. No analytics, no tracking.";

export const Route = createFileRoute("/privacy")({
  head: () => seo({ title, description, path: "/privacy", type: "article" }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16">
      <article className="panel max-w-3xl rounded-lg p-6 md:p-8">
        <div className="mb-8 border-b border-border pb-6">
          <p className="text-sm font-medium text-muted-foreground">Privacy Policy</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <div className="space-y-5">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {privacyContent}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
