import { createFileRoute } from "@tanstack/react-router";
import { formatReleaseDate, releases, type ChangelogRelease } from "@/lib/changelog";
import { RELEASES_URL, REPORT_BUG_URL } from "@/lib/site";
import { seo } from "@/lib/seo";

const title = "Changelog — what is new and what is coming in Bifurc";
const description =
  "What changed in each version of Bifurc, and what is already finished for the next one.";

export const Route = createFileRoute("/changelog")({
  head: () => seo({ title, description, path: "/changelog" }),
  component: Changelog,
});

function Release({ release, upcoming }: { release: ChangelogRelease; upcoming?: boolean }) {
  return (
    <section
      id={`v${release.version}`}
      className="grid scroll-mt-24 gap-6 border-t border-border py-12 md:grid-cols-[11rem_1fr]"
    >
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">v{release.version}</h2>
        {upcoming ? (
          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Upcoming
          </span>
        ) : release.date ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
          </p>
        ) : null}
      </div>
      <div>
        <p className="leading-relaxed text-muted-foreground">{release.summary}</p>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border">
          {release.items.map((item) => (
            <li key={item.title} className="bg-surface p-5">
              <h3 className="text-sm font-medium">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Changelog() {
  return (
    <div className="relative overflow-hidden">
      <div className="relative mx-auto w-full max-w-4xl px-5 py-20">
        <p className="text-sm font-medium text-muted-foreground">Changelog</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          What is new, and what is next
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Every version of Bifurc and what changed in it. The upcoming version lists only work that
          is already finished and waiting for the release.
        </p>

        <div className="mt-14">
          {releases.map((release) => (
            <Release key={release.version} release={release} />
          ))}
        </div>

        <p className="border-t border-border pt-8 text-sm text-muted-foreground">
          Downloads for every version are on the{" "}
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="text-primary underline-offset-4 hover:underline"
          >
            releases page
          </a>
          . Missing something?{" "}
          <a
            href={REPORT_BUG_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="text-primary underline-offset-4 hover:underline"
          >
            Ask for it on GitHub
          </a>
          .
        </p>
      </div>
    </div>
  );
}
