import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Lock, X } from "lucide-react";
import { ForkStory } from "@/components/home/ForkStory";
import { Hero } from "@/components/home/Hero";
import { ProtocolMarquee } from "@/components/home/ProtocolMarquee";
import { Eyebrow, Reveal } from "@/components/home/Reveal";
import { TerminalDemo } from "@/components/home/TerminalDemo";
import { Toolbelt } from "@/components/home/Toolbelt";
import { Versus } from "@/components/home/Versus";
import { DownloadCta } from "@/components/site/DownloadCta";
import { FeatureMarquee } from "@/components/site/FeatureMarquee";
import { seo } from "@/lib/seo";

const title = "Bifurc — free Postman alternative with a proxy and mocks built in";
const socialTitle = "Bifurc — every API tool you juggle. One app.";
const description =
  "One free, native app for your API client, proxy, mock server, traffic capture and mail inbox. Retire Postman, Charles and WireMock. No account, no cloud, no seat limits.";

export const Route = createFileRoute("/")({
  head: () => seo({ title, socialTitle, description, path: "/" }),
  component: Home,
});

const sent = [
  "The requests you send, to the hosts you send them to",
  "A workspace you sync, to your own GitHub repository",
  "A daily look at GitHub for a newer release, which you can turn off",
];

const neverSent = [
  "Analytics, telemetry or crash reports of any kind",
  "Names, URLs, hosts, paths or patterns",
  "Headers, bodies, scripts, variables or secrets",
  "Captured or proxied traffic",
];

function Home() {
  return (
    <>
      <Hero />
      <ProtocolMarquee />
      <Toolbelt />
      <ForkStory />
      <Versus />
      <TerminalDemo />

      {/* FEATURES */}
      <section id="features" className="overflow-hidden border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-28">
          <Reveal className="max-w-3xl">
            <Eyebrow>In the box</Eyebrow>
            <h2 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
              And everything else your localhost needs.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Flows that chain requests on a canvas, signed webhooks, encrypted vaults, a health bar
              for your services, and a workspace you can diff, restore and push to your own repo.
            </p>
          </Reveal>
        </div>
        <Reveal variant="scale">
          <FeatureMarquee />
        </Reveal>
        <p className="pb-24 pt-10 text-center text-sm">
          <Link
            to="/features"
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            See how each one works
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </p>
      </section>

      {/* PRIVACY */}
      <section className="relative overflow-hidden border-t border-border">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal>
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-moss/15 text-moss">
              <Lock className="size-6" />
            </span>
            <h2 className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.02] sm:text-5xl">
              Your traffic never leaves your machine.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Workspaces, captured traffic, certificates and secrets stay on your computer unless
              you sync a workspace to your own repository. Bifurc has no analytics and no tracking.
              The details are in the{" "}
              <Link to="/privacy" className="text-foreground underline underline-offset-4">
                privacy policy
              </Link>{" "}
              and the{" "}
              <Link to="/tos" className="text-foreground underline underline-offset-4">
                terms of use
              </Link>
              .
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            <Reveal delay={80} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold">What leaves your machine</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {sent.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-moss" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={160} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold">What never does</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {neverSent.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <X className="mt-0.5 size-4 shrink-0 text-rose" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-border">
        <div aria-hidden className="pointer-events-none absolute inset-0"></div>
        <Reveal
          variant="scale"
          className="relative mx-auto w-full max-w-4xl px-5 py-32 text-center"
        >
          <img src="/logo.svg" alt="" className="mx-auto size-20 rounded-[1.4rem] shadow-2xl" />
          <h2 className="font-display mt-10 text-balance text-5xl font-semibold leading-[0.98] sm:text-7xl">
            Make room in your dock.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            The API client, the debugging proxy, the mock server and the mail catcher, in one free
            app. Map your first service in a minute; the rest is already there.
          </p>
          <div className="mt-10 flex justify-center">
            <DownloadCta centered primaryClassName="px-8 py-4 text-base" />
          </div>
          <p className="mt-5 font-mono text-xs text-muted-foreground">
            Free · No account · Windows, macOS and Linux
          </p>
        </Reveal>
      </section>
    </>
  );
}
