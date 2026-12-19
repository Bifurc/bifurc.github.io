import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { chapterDemos } from "@/components/features/ChapterDemos";
import { Eyebrow, Reveal } from "@/components/home/Reveal";
import { DownloadCta } from "@/components/site/DownloadCta";
import { featureCatalog } from "@/lib/feature-catalog";
import { featureChapters } from "@/lib/feature-chapters";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "Features — API client, localhost proxy, mocks and capture | Bifurc";
const description =
  "How Bifurc works: name your local services, watch their traffic, mock or break any call, chain requests into flows, drive it all from the terminal, and keep it in git.";

export const Route = createFileRoute("/features/")({
  head: () => seo({ title, description, path: "/features" }),
  component: Features,
});

/** Highlights the chapter whose section is crossing the middle of the viewport. */
function useActiveChapter() {
  const [active, setActive] = useState<string>(featureChapters[0]!.key);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const chapter of featureChapters) {
      const el = document.getElementById(chapter.key);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

function Features() {
  const active = useActiveChapter();

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0"></div>
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-20 sm:pt-28">
          <Eyebrow className="reveal">Features</Eyebrow>
          <h1
            className="reveal font-display mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Six jobs you do every day. Watch them work.
          </h1>
          <p
            className="reveal mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            {featureCatalog.length} features, grouped by what you are trying to get done. Each
            chapter plays out the way it works in the app.
          </p>
        </div>
      </section>

      {/* Chapter nav: sticks under the site header. */}
      <nav
        aria-label="Feature chapters"
        className="sticky top-16 z-40 border-y border-border bg-background/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-5 py-2.5 [scrollbar-width:none]">
          {featureChapters.map((chapter, i) => (
            <a
              key={chapter.key}
              href={`#${chapter.key}`}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                active === chapter.key
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="font-mono text-xs" style={{ color: chapter.color }}>
                0{i + 1}
              </span>
              {chapter.verb}
            </a>
          ))}
        </div>
      </nav>

      {featureChapters.map((chapter, i) => {
        const Demo = chapterDemos[chapter.key];
        const features = chapter.slugs
          .map((slug) => featureCatalog.find((f) => f.slug === slug))
          .filter((f) => f !== undefined);
        const flip = i % 2 === 1;
        return (
          <section
            key={chapter.key}
            id={chapter.key}
            className={cn("scroll-mt-32 border-b border-border", flip && "bg-surface")}
            style={{ "--hue": chapter.color } as CSSProperties}
          >
            <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16">
              <div className={cn(flip && "lg:order-2")}>
                <Reveal>
                  <p className="font-mono text-sm" style={{ color: chapter.color }}>
                    0{i + 1} — {chapter.verb}
                  </p>
                  <h2 className="font-display mt-4 text-balance text-4xl font-semibold leading-[1.02] sm:text-5xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                    {chapter.intro}
                  </p>
                </Reveal>
                <ul className="mt-10 divide-y divide-border border-y border-border">
                  {features.map((feature, j) => (
                    <Reveal as="li" key={feature.slug} delay={j * 70}>
                      <Link
                        to="/features/$slug"
                        params={{ slug: feature.slug }}
                        className="group flex gap-4 py-5 transition-colors"
                      >
                        <span
                          className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            color: chapter.color,
                            background: `color-mix(in oklab, ${chapter.color} 14%, transparent)`,
                          }}
                        >
                          <feature.icon className="size-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 font-medium">
                            {feature.title}
                            <ArrowRight
                              className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                              style={{ color: chapter.color }}
                            />
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </span>
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </ul>
              </div>
              <div className={cn("min-w-0", flip && "lg:order-1")}>
                <Reveal variant="scale" className="lg:sticky lg:top-36">
                  <div className="relative">
                    <div className="relative">
                      <Demo />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="relative overflow-hidden">
        <Reveal variant="scale" className="relative mx-auto max-w-3xl px-5 py-28 text-center">
          <h2 className="font-display text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
            All of it. One free download.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every feature above ships in the same app, with no account and no paid tier.
          </p>
          <div className="mt-9 flex justify-center">
            <DownloadCta centered primaryClassName="px-8 py-4 text-base" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
