import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Github, Menu, X } from "lucide-react";
import {
  CHROME_EXTENSION_REVIEW_URL,
  CHROME_EXTENSION_URL,
  FIREFOX_EXTENSION_REVIEW_URL,
  FIREFOX_EXTENSION_URL,
  KOFI_URL,
  MICROSOFT_STORE_REVIEW_URL,
  REPORT_BUG_URL,
  SOURCE_REPO_URL,
  SPONSORS_URL,
} from "@/lib/site";
import { comparisons } from "@/lib/compare";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/pricing", label: "Pricing" },
  { to: "/open-source", label: "Open source" },
  { to: "/docs", label: "Docs" },
  { to: "/changelog", label: "Changelog" },
  { to: "/download", label: "Download" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link to="/" className="group flex items-center gap-2.5">
          <img src="/logo.svg" alt="" className="size-7 rounded-md" />
          <span className="text-sm font-semibold tracking-tight">Bifurc</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SOURCE_REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface sm:inline-flex"
          >
            <Github className="size-4" />
            GitHub
          </a>
          <Link
            to="/download"
            className="hidden items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <Download className="size-4" />
            Download
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm text-muted-foreground last:border-0"
                activeProps={{ className: "text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SOURCE_REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="border-b border-border/60 py-3 text-sm text-muted-foreground last:border-0"
            >
              GitHub
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="" className="size-7 rounded-md" />
            <span className="text-sm font-semibold">Bifurc</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A native desktop workspace, engine and CLI for localhost routing, traffic capture,
            mocking and API requests, with everything you save kept in git.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground">Product</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/features" className="text-muted-foreground hover:text-foreground">
                Features
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="text-muted-foreground hover:text-foreground">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/download" className="text-muted-foreground hover:text-foreground">
                Download
              </Link>
            </li>
            <li>
              <Link to="/changelog" className="text-muted-foreground hover:text-foreground">
                Changelog
              </Link>
            </li>
            <li>
              <Link to="/open-source" className="text-muted-foreground hover:text-foreground">
                Open source
              </Link>
            </li>
            <li>
              <a
                href={SOURCE_REPO_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={KOFI_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Support on Ko-fi
              </a>
            </li>
            <li>
              <a
                href={SPONSORS_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                GitHub Sponsors
              </a>
            </li>
            <li>
              <a
                href={CHROME_EXTENSION_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Chrome Extension
              </a>
            </li>
            <li>
              <a
                href={FIREFOX_EXTENSION_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Firefox Add-on
              </a>
            </li>
            <li>
              <Link to="/docs" className="text-muted-foreground hover:text-foreground">
                Docs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground">Compare</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {comparisons.map((comparison) => (
              <li key={comparison.slug}>
                <Link
                  to="/compare/$slug"
                  params={{ slug: comparison.slug }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  vs {comparison.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/compare" className="text-muted-foreground hover:text-foreground">
                All comparisons
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/about" className="text-muted-foreground hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </li>
            <li>
              <a
                href={REPORT_BUG_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Report a bug
              </a>
            </li>
            <li>
              <a
                href={MICROSOFT_STORE_REVIEW_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Review the app
              </a>
            </li>
            <li>
              <a
                href={CHROME_EXTENSION_REVIEW_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Review on Chrome
              </a>
            </li>
            <li>
              <a
                href={FIREFOX_EXTENSION_REVIEW_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                Review on Firefox
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground">Legal</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/privacy" className="text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/tos" className="text-muted-foreground hover:text-foreground">
                Terms of Use
              </Link>
            </li>
          </ul>
          <a
            href="https://nicklaunches.com/products/bifurc/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block"
          >
            <img
              alt="Bifurc on Nick Launches"
              width="244"
              height="56"
              loading="lazy"
              src="https://nicklaunches.com/badges/featured-dark.png"
              className="h-auto max-w-full"
            />
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Bifurc · Open source · AGPL-3.0</span>
          <span>Your work stays on your machine. No analytics, no tracking.</span>
        </div>
      </div>
    </footer>
  );
}
