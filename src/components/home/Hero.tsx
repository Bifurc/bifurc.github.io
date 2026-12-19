import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AppMockup } from "@/components/site/AppMockup";
import { DownloadCta } from "@/components/site/DownloadCta";
import { InstallCommand } from "@/components/site/InstallCommand";
import { APP_VERSION } from "@/lib/site";

/** The app window, shown flat under the headline. */
function Mockup() {
  return (
    <div className="mt-16">
      <AppMockup />
      <p className="mt-4 text-sm text-muted-foreground">
        Real screenshots. Click the sidebar to look around.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16">
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-16 sm:pt-24 md:pb-24">
        <div className="max-w-3xl">
          <p
            className="reveal font-mono text-sm text-muted-foreground"
            style={{ animationDelay: "40ms" }}
          >
            Version {APP_VERSION}
          </p>
          <h1
            className="reveal font-display mt-5 text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Every API tool you juggle, in one app.
          </h1>
          <p
            className="reveal mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "200ms" }}
          >
            An API client, proxy, mock server, traffic capture and mail inbox sharing one workspace.
            Native, free, and on your machine. No account, no cloud, no seat limits.
          </p>
          <div
            className="reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "280ms" }}
          >
            <DownloadCta primaryClassName="px-6 py-3 text-base" />
            <Link
              to="/compare/$slug"
              params={{ slug: "postman" }}
              className="group inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-base font-medium transition-colors hover:bg-surface"
            >
              Bifurc vs Postman
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="reveal mt-6" style={{ animationDelay: "340ms" }}>
            <InstallCommand />
          </div>
          <p
            className="reveal mt-4 text-sm text-muted-foreground"
            style={{ animationDelay: "380ms" }}
          >
            Windows, macOS and Linux. Free, every feature included.
          </p>
        </div>

        {/* The app window is too small to read on a phone, so the hero ends at the install command there. */}
        <div className="reveal hidden md:block" style={{ animationDelay: "420ms" }}>
          <Mockup />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href="https://www.producthunt.com/products/bifurc?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-bifurc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <img
              alt="Bifurc - Local-first API toolkit — proxy, client, mocks & flows | Product Hunt"
              width="250"
              height="54"
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1290225&theme=light&t=1793102816571"
            />
          </a>
          <a
            href="https://nicklaunches.com/products/bifurc/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <img
              alt="Bifurc on Nick Launches"
              width="244"
              height="56"
              src="https://nicklaunches.com/badges/featured.png"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
