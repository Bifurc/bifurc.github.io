import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/home/Reveal";
import { DownloadCta } from "@/components/site/DownloadCta";
import { useInView, useScrollProgress } from "@/hooks/use-motion";
import { formatReleaseDate, releases } from "@/lib/changelog";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "About Bifurc — local-first tooling for developers";
const description =
  "Why Bifurc exists: one native desktop app, engine and CLI for localhost names, proxying, traffic capture, mocking and API requests, built local-first.";

export const Route = createFileRoute("/about")({
  head: () => seo({ title, description, path: "/about" }),
  component: About,
});

/** The ports from the opening line, drifting behind the hero. */
const ports = [
  { label: "localhost:3000", x: "8%", y: "18%", d: "0s" },
  { label: "localhost:5173", x: "72%", y: "12%", d: "-2s" },
  { label: "localhost:8080", x: "80%", y: "62%", d: "-4s" },
  { label: "127.0.0.1:7000", x: "4%", y: "70%", d: "-1s" },
  { label: "localhost:4000", x: "58%", y: "82%", d: "-5s" },
  { label: "0.0.0.0:9229", x: "30%", y: "6%", d: "-3s" },
];

const principles = [
  {
    title: "Local-first, always",
    body: "Your mappings, certificates, requests and secrets stay on your disk. No account is needed; GitHub sign-in is only for syncing. No analytics, no tracking.",
    color: "var(--moss)",
  },
  {
    title: "Native speed",
    body: "The interface, the engine and the CLI are all Rust. There is no Electron shell and no Node runtime between you and your traffic.",
    color: "var(--sea)",
  },
  {
    title: "Free where it counts",
    body: "Every feature is included, with no account and no seat limit. You should not have to ask a manager before you can see what your app is sending.",
    color: "var(--clay-light)",
  },
];

/** Story lines that light up one by one as they scroll past. */
const story = [
  "Modern apps are rarely one process.",
  "There's a web client, an API, a worker, an admin panel and a webhook receiver, each on a port nobody remembers.",
  "All of them break cookies and callbacks in slightly different ways.",
  "Bifurc started as a small tool to fix exactly that: give every service a real name, and one place to see what flows between them.",
  "The API client came next, because the moment you can see a bad request, you want to replay it.",
];

/** Weeks from the first release to the latest, for the timeline's heading. */
function weeksOfReleases() {
  const dates = releases.flatMap((r) => (r.date ? [Date.parse(r.date)] : []));
  return Math.max(1, Math.round((Math.max(...dates) - Math.min(...dates)) / (7 * 864e5)));
}

function StoryLine({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLParagraphElement>({ rootMargin: "0px 0px -35% 0px" });
  return (
    <p
      ref={ref}
      className={cn(
        "font-display text-balance text-3xl font-semibold leading-tight transition-colors duration-700 sm:text-5xl",
        inView ? "text-foreground" : "text-foreground/15",
      )}
    >
      {text}
    </p>
  );
}

function Timeline() {
  const ref = useScrollProgress<HTMLOListElement>("center");
  // Oldest first, so the line grows downwards through time.
  const ordered = [...releases].reverse();
  return (
    <ol ref={ref} className="relative ml-3 [--p:0] sm:ml-0">
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-border sm:left-1/2" />
      <span
        aria-hidden
        className="absolute left-0 top-0 w-px origin-top bg-muted-foreground sm:left-1/2"
        style={{ height: "100%", transform: "scaleY(var(--p))" }}
      />
      {ordered.map((release, i) => {
        const right = i % 2 === 1;
        const latest = i === ordered.length - 1;
        return (
          <li
            key={release.version}
            className="relative pb-16 pl-8 last:pb-0 sm:grid sm:grid-cols-2 sm:pl-0"
          >
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-1.5 size-3 -translate-x-1/2 rounded-full border-2 border-background sm:left-1/2",
                latest
                  ? "bg-clay-light shadow-[0_0_0_6px_color-mix(in_oklab,var(--clay)_30%,transparent)]"
                  : "bg-muted-foreground",
              )}
            />
            <Reveal
              variant={right ? "right" : "left"}
              className={cn(right ? "sm:col-start-2 sm:pl-12" : "sm:pr-12 sm:text-right")}
            >
              <p className="font-mono text-sm text-foreground">
                v{release.version}
                {release.date ? (
                  <span className="text-muted-foreground">
                    {" "}
                    · {formatReleaseDate(release.date)}
                  </span>
                ) : null}
              </p>
              <p
                className={cn(
                  "mt-2 text-pretty text-lg leading-relaxed",
                  latest ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {release.summary}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {ports.map((port) => (
            <span
              key={port.label}
              className="absolute hidden rounded-md border border-border bg-surface/60 px-3 py-1.5 font-mono text-sm text-muted-foreground/60 line-through decoration-clay-light/70 md:block"
              style={{ left: port.x, top: port.y, animationDelay: port.d }}
            >
              {port.label}
            </span>
          ))}
        </div>
        <div className="relative mx-auto w-full max-w-5xl px-5 py-28 text-center sm:py-40">
          <Eyebrow className="reveal">About</Eyebrow>
          <h1
            className="reveal font-display mx-auto mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] sm:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Built by people tired of{" "}
            <span className="font-mono text-[0.8em] tracking-tight text-foreground">
              localhost:3000
            </span>
          </h1>
          <p
            className="reveal mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "180ms" }}
          >
            Today Bifurc is one native app, with an engine and a CLI behind it, covering the whole
            loop: map, route, inspect, test, mock.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-4xl space-y-10 px-5 py-28 sm:space-y-14 sm:py-36">
          {story.map((line) => (
            <StoryLine key={line} text={line} />
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto w-full max-w-5xl px-5 py-28">
        <Reveal className="mb-16 text-center">
          <Eyebrow>So far</Eyebrow>
          <h2 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
            {releases.length} releases. {weeksOfReleases()} weeks.
          </h2>
        </Reveal>
        <Timeline />
        <p className="mt-14 text-center text-sm">
          <Link
            to="/changelog"
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            Read the full changelog
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </p>
      </section>

      {/* PRINCIPLES */}
      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-5 py-28">
          <Reveal>
            <Eyebrow>What we hold to</Eyebrow>
          </Reveal>
          <div className="mt-10">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 60}
                className="grid gap-4 border-t border-border py-12 last:border-b sm:grid-cols-[8rem_1fr_1.3fr] sm:gap-10"
              >
                <span
                  className="font-display text-6xl font-semibold leading-none sm:text-7xl"
                  style={{ color: p.color }}
                >
                  0{i + 1}
                </span>
                <h3 className="font-display text-3xl font-semibold sm:text-4xl">{p.title}</h3>
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="relative overflow-hidden border-t border-border">
        <Reveal variant="scale" className="relative mx-auto max-w-3xl px-5 py-28 text-center">
          <h2 className="font-display text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
            Built with your feedback.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Bug reports from people who run six services at once are the reason most of these
            features exist. Tell us what is missing.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <DownloadCta centered primaryClassName="px-7 py-3.5 text-base" />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-6 py-3.5 text-base font-medium transition-colors hover:border-clay/60"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
