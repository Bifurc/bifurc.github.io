import { createFileRoute } from "@tanstack/react-router";
import { comparisons } from "@/lib/compare";
import { docs } from "@/lib/docs";
import { featureCatalog } from "@/lib/feature-catalog";
import { SITE_URL } from "@/lib/seo";

const staticPaths = [
  "/",
  "/features",
  "/docs",
  "/download",
  "/pricing",
  "/open-source",
  "/compare",
  "/changelog",
  "/about",
  "/contact",
  "/privacy",
  "/tos",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          ...staticPaths,
          ...featureCatalog.map((feature) => `/features/${feature.slug}`),
          ...docs.map((doc) => `/docs/${doc.slug}`),
          ...comparisons.map((comparison) => `/compare/${comparison.slug}`),
        ];
        const urls = paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n");
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(body, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
