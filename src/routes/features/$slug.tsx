import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { AppMockup } from "@/components/site/AppMockup";
import { featureCatalog, getFeature } from "@/lib/feature-catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/features/$slug")({
  loader: ({ params }) => {
    const feature = getFeature(params.slug);
    if (!feature) {
      throw notFound();
    }
    // Only the slug crosses to the client: a feature holds its icon component, which cannot be serialized.
    return { slug: feature.slug };
  },
  head: ({ params }) => {
    const feature = getFeature(params.slug);
    const title = feature ? `${feature.seoTitle} | Bifurc` : "Bifurc features";
    const description = feature?.description ?? "A Bifurc feature.";
    return seo({ title, description, path: `/features/${params.slug}`, type: "article" });
  },
  component: FeatureDetail,
});

function FeatureDetail() {
  const { slug } = Route.useParams();
  const feature = getFeature(slug);
  if (!feature) {
    throw notFound();
  }
  const Icon = feature.icon;

  const index = featureCatalog.findIndex((f) => f.slug === slug);
  const previousFeature = index > 0 ? featureCatalog[index - 1] : null;
  const nextFeature =
    index >= 0 && index < featureCatalog.length - 1 ? featureCatalog[index + 1] : null;

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16">
      <Link
        to="/features"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        All features
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
          <Icon className="size-5" />
        </span>
        <p className="text-sm font-medium text-muted-foreground">Feature</p>
      </div>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        {feature.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {feature.description}
      </p>

      <AppMockup key={slug} screen={feature.screen} className="mt-10" />
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">How it works</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{feature.detail}</p>

      <h2 className="mt-10 text-2xl font-semibold tracking-tight">When to use it</h2>
      <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
        {feature.useCases.map((useCase) => (
          <li key={useCase}>{useCase}</li>
        ))}
      </ul>

      {feature.docSlug ? (
        <Link
          to="/docs/$slug"
          params={{ slug: feature.docSlug }}
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          <BookOpen className="size-4" />
          Read the docs
          <ArrowRight className="size-4" />
        </Link>
      ) : (
        <Link
          to="/docs"
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          <BookOpen className="size-4" />
          Browse the docs
          <ArrowRight className="size-4" />
        </Link>
      )}

      <div className="mt-14 flex items-center justify-between gap-6 border-t border-border pt-8 text-sm">
        {previousFeature ? (
          <Link
            to="/features/$slug"
            params={{ slug: previousFeature.slug }}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="block text-xs text-muted-foreground">Previous</span>
            <span className="mt-1 block">&larr; {previousFeature.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextFeature ? (
          <Link
            to="/features/$slug"
            params={{ slug: nextFeature.slug }}
            className="text-right text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="block text-xs text-muted-foreground">Next</span>
            <span className="mt-1 block">{nextFeature.title} &rarr;</span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
