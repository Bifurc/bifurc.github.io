import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/site/NotFound";

/** Rendered at build time to /404.html, which GitHub Pages serves for any address the site has no page for. */
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: "Page not found — Bifurc" }, { name: "robots", content: "noindex" }],
  }),
  component: NotFound,
});
