import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BookOpen, Hash, Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { docGroups, docs, getDocHeadings, type DocHeading } from "@/lib/docs";
import { cn } from "@/lib/utils";

/** Opens on Ctrl K / ⌘K or "/" and jumps to any doc or any heading inside one. */
export function DocsSearch({ className, wide }: { className?: string; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement && /^(INPUT|TEXTAREA)$/.test(event.target.tagName);
      if (
        (event.key === "k" && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" && !typing)
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const index = useMemo(
    () => docs.map((doc) => ({ ...doc, headings: getDocHeadings(doc.slug) })),
    [],
  );

  const go = (slug: string, hash?: string) => {
    setOpen(false);
    void navigate({ to: "/docs/$slug", params: { slug }, ...(hash ? { hash } : {}) });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 text-left text-muted-foreground transition-colors hover:border-clay/50",
          wide ? "h-14 text-base" : "h-9 text-sm",
          className,
        )}
      >
        <Search className={wide ? "size-5" : "size-4"} />
        <span className="flex-1">Search the docs</span>
        <kbd className="rounded border border-border bg-surface-2 px-1.5 font-mono text-[11px]">
          Ctrl K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search docs and sections…" />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>Nothing matches. Try a protocol, a screen or a command.</CommandEmpty>
          {index.map((doc) => (
            <CommandGroup key={doc.slug} heading={doc.title}>
              <CommandItem value={`${doc.title} ${doc.description}`} onSelect={() => go(doc.slug)}>
                <BookOpen className="text-foreground" />
                <span className="font-medium">{doc.title}</span>
              </CommandItem>
              {doc.headings.map((h) => (
                <CommandItem
                  key={h.id}
                  value={`${doc.title} ${h.text}`}
                  onSelect={() => go(doc.slug, h.id)}
                  className={h.depth === 3 ? "pl-8" : undefined}
                >
                  <Hash className="text-muted-foreground" />
                  {h.text}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}

function Sidebar({ current }: { current?: string | undefined }) {
  return (
    <nav aria-label="Documentation" className="space-y-7 text-sm">
      {docGroups.map((group) => (
        <div key={group}>
          <p className="px-3 text-sm font-medium text-muted-foreground">{group}</p>
          <ul className="mt-2 space-y-0.5 border-l border-border">
            {docs
              .filter((doc) => doc.group === group)
              .map((doc) => {
                const active = doc.slug === current;
                return (
                  <li key={doc.slug}>
                    <Link
                      to="/docs/$slug"
                      params={{ slug: doc.slug }}
                      className={cn(
                        "-ml-px block border-l py-1.5 pl-3 transition-colors",
                        active
                          ? "border-clay-light font-medium text-foreground"
                          : "border-transparent text-muted-foreground hover:border-muted-foreground hover:text-foreground",
                      )}
                    >
                      {doc.title}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** "On this page": the doc's headings, with the one you are reading highlighted. */
export function TableOfContents({ headings }: { headings: DocHeading[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -70% 0px" },
    );
    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="text-sm font-medium text-muted-foreground">On this page</p>
      <ul className="mt-3 space-y-1.5">
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-3" : undefined}>
            <a
              href={`#${h.id}`}
              className={cn(
                "block leading-snug transition-colors",
                active === h.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The docs shell: sidebar on the left, the page in the middle, an optional rail on the right. */
export function DocsLayout({
  current,
  aside,
  children,
}: {
  current?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="mx-auto w-full max-w-7xl px-5">
      <div className="flex gap-10">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] space-y-6 overflow-y-auto py-10 pr-2">
            <DocsSearch />
            <Sidebar current={current} />
          </div>
        </aside>

        <div className="min-w-0 flex-1 py-10">
          {/* Small screens: search and a collapsible contents list. */}
          <div className="mb-8 space-y-3 lg:hidden">
            <DocsSearch />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="w-full rounded-lg border border-border px-3 py-2 text-left text-sm text-muted-foreground"
            >
              {menuOpen ? "Hide contents" : "All docs"}
            </button>
            {menuOpen ? (
              <div className="rounded-lg border border-border p-4">
                <Sidebar current={current} />
              </div>
            ) : null}
          </div>
          {children}
        </div>

        {aside ? (
          <aside className="hidden w-52 shrink-0 xl:block">
            <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-10">
              {aside}
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
