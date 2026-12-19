import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { featureCatalog, type FeatureCatalogItem } from "@/lib/feature-catalog";
import { cn } from "@/lib/utils";

/** Three rows, alternating direction, at slightly different speeds so they never line up. */
const rows = [
  { duration: "70s", reverse: false },
  { duration: "60s", reverse: true },
  { duration: "80s", reverse: false },
];

function FeatureCard({
  feature,
  hue,
  hidden,
}: {
  feature: FeatureCatalogItem;
  hue: string;
  hidden: boolean;
}) {
  const Icon = feature.icon;
  return (
    <Link
      to="/features/$slug"
      params={{ slug: feature.slug }}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className="group relative flex w-[18rem] shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:w-[22rem] sm:p-6"
      style={{ "--hue": hue } as CSSProperties}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl border opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ borderColor: "color-mix(in oklab, var(--hue) 55%, transparent)" }}
      />
      <span className="relative flex items-center gap-3">
        <span
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg"
          style={{
            color: "var(--hue)",
            background: "color-mix(in oklab, var(--hue) 14%, transparent)",
          }}
        >
          <Icon className="size-5" />
        </span>
        <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">
          {feature.title}
        </span>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </span>
      <span className="relative mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {feature.description}
      </span>
    </Link>
  );
}

/**
 * Every feature as a card, in three full-width rows that drift in alternating directions. Each row is
 * its cards twice over, so translating by half loops seamlessly; hovering a row pauses it.
 */
export function FeatureMarquee({ className }: { className?: string }) {
  const withHue = featureCatalog.map((feature, i) => ({ feature, hue: "var(--muted-foreground)" }));

  return (
    <div
      className={cn(
        "space-y-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      {rows.map((row, r) => {
        const cards = withHue.filter((_, i) => i % rows.length === r);
        return (
          // Reduced motion stops the animation, so the row scrolls by hand instead.
          <div key={r} className="overflow-hidden motion-reduce:overflow-x-auto">
            <div
              className="flex w-max animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]"
              style={{
                animationDuration: row.duration,
                animationDirection: row.reverse ? "reverse" : "normal",
              }}
            >
              {[false, true].map((hidden) =>
                cards.map(({ feature, hue }) => (
                  <FeatureCard
                    key={`${feature.slug}-${hidden}`}
                    feature={feature}
                    hue={hue}
                    hidden={hidden}
                  />
                )),
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
