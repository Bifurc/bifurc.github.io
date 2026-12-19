export const PRODUCTION_URL = "https://bifurc.github.io";
/**
 * Public origin of the site. Social crawlers need absolute URLs for images and canonicals. A preview
 * deploy builds with VITE_SITE_URL so its share cards point at itself, not production.
 */
export const SITE_URL: string = import.meta.env["VITE_SITE_URL"] || PRODUCTION_URL;
/** A preview deploy asks search engines not to index it, so it never competes with production. */
export const IS_PREVIEW = SITE_URL !== PRODUCTION_URL;
export const SITE_NAME = "Bifurc";

/** 1200 × 630 card shown by X, Slack, LinkedIn, Discord and friends. */
export const OG_IMAGE = {
  url: `${SITE_URL}/og-v2.png`,
  width: 1200,
  height: 630,
  alt: "Bifurc — every API tool you juggle, one app: API client, proxy, mocks, capture and a mail inbox.",
};

type SeoInput = {
  title: string;
  description: string;
  /** Path of the page, starting with a slash. */
  path: string;
  type?: "website" | "article";
  /** Title for share cards when it should differ from the search-result title. */
  socialTitle?: string;
};

/**
 * The one URL a page should be reached at (https, no www, no trailing slash), or null when `url` is it.
 * Answered with a 301 so search engines merge the variants instead of indexing duplicates.
 */
export function canonicalRedirect(url: URL): string | null {
  const site = new URL(SITE_URL);
  const target = new URL(url);
  // Only the production host is forced to https and the bare domain; dev and preview hosts are left alone.
  if (target.hostname === site.hostname || target.hostname === `www.${site.hostname}`) {
    target.protocol = site.protocol;
    target.hostname = site.hostname;
  }
  if (target.pathname.length > 1 && target.pathname.endsWith("/")) {
    target.pathname = target.pathname.replace(/\/+$/, "") || "/";
  }
  return target.href === url.href ? null : target.href;
}

/** Per-page head tags. The image and site-wide tags are set once in the root route. */
export function seo({ title, description, path, type = "website", socialTitle = title }: SeoInput) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
