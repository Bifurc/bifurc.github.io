import { createFileRoute, Link } from "@tanstack/react-router";
import { Bug, Download as DownloadIcon } from "lucide-react";
import { DownloadOptions } from "@/components/site/DownloadOptions";
import { formatCount, useReleaseStats } from "@/lib/release-stats";
import {
  ISSUES_URL,
  RELEASES_REPO,
  RELEASES_URL,
  REPORT_BUG_URL,
  SOURCE_REPO_URL,
} from "@/lib/site";
import { seo } from "@/lib/seo";

const title = "Download Bifurc free for Windows, macOS and Linux";
const description =
  "Get Bifurc for Windows from the Microsoft Store, Microsoft's signed installer or winget, and on macOS or Linux with one terminal command. Add the Chrome or Firefox extension too.";

export const Route = createFileRoute("/download")({
  head: () => seo({ title, description, path: "/download" }),
  component: Download,
});

const firstRun = [
  "Install the app, accept the terms and the privacy policy, and pick how it looks.",
  "Create your first workspace. Signing in with GitHub to sync it is optional.",
  "Map a name like api.localhost to the port it should reach, then open it in your browser.",
];

function Download() {
  const { tag, totalDownloads } = useReleaseStats();

  return (
    <div className="relative overflow-hidden">
      <div className="relative mx-auto w-full max-w-4xl px-5 py-20">
        <p className="text-sm font-medium text-muted-foreground">Download</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Get Bifurc</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Free to use. Grab the desktop app for Windows, macOS or Linux, then add the browser
          extension if you want it.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
          {tag ? (
            <a
              href={`${RELEASES_URL}/tag/${tag}`}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground"
            >
              Latest release {tag}
            </a>
          ) : null}
          {totalDownloads !== null ? (
            <span className="inline-flex items-center gap-1.5">
              <DownloadIcon className="size-3.5" />
              <span title={`${totalDownloads.toLocaleString("en")} downloads from GitHub releases`}>
                {formatCount(totalDownloads)} downloads
              </span>
            </span>
          ) : null}
        </div>

        <div className="mt-10">
          <DownloadOptions />
        </div>

        <div className="mt-14 panel rounded-lg p-8">
          <h2 className="text-lg font-semibold tracking-tight">Verify your download</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Every release has a <code className="font-mono">SHA256SUMS.txt</code> and signed build
            provenance on GitHub. Check a file against both:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-md bg-background p-4 font-mono text-xs">
            {`sha256sum -c SHA256SUMS.txt --ignore-missing
gh attestation verify <file> --repo ${RELEASES_REPO}`}
          </pre>
          <p className="mt-4 text-sm text-muted-foreground">
            Prefer to build it yourself?{" "}
            <a
              href={SOURCE_REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline-offset-4 hover:underline"
            >
              Build from source
            </a>
            .
          </p>
        </div>

        <div className="mt-8 panel rounded-lg p-8">
          <h2 className="text-lg font-semibold tracking-tight">First run, in three steps</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {firstRun.map((step, i) => (
              <li key={step}>
                <span className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-7 flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
            <Bug className="size-4" />
            Found a bug or missing something?{" "}
            <a
              href={REPORT_BUG_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline-offset-4 hover:underline"
            >
              Report it on GitHub
            </a>
            , or{" "}
            <a
              href={ISSUES_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline-offset-4 hover:underline"
            >
              browse open issues
            </a>
            .
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Step-by-step reference material lives in the{" "}
            <Link to="/docs" className="text-primary underline-offset-4 hover:underline">
              docs
            </Link>
            , including the privacy policy and terms of use.
          </p>
        </div>
      </div>
    </div>
  );
}
