import type { CSSProperties } from "react";
import { useScrollProgress } from "@/hooks/use-motion";

/** The kinds of tool a local API workflow usually needs, each with the apps people use for it today. */
const tools = [
  {
    kind: "API client",
    apps: "Postman · Insomnia · Bruno",
    color: "var(--sea)",
    x: -0.95,
    y: -0.7,
    r: -8,
  },
  {
    kind: "Debugging proxy",
    apps: "Charles · Fiddler",
    color: "var(--plum)",
    x: 0.9,
    y: -0.75,
    r: 6,
  },
  { kind: "Mock server", apps: "WireMock · Mockoon", color: "var(--sun)", x: -1.05, y: 0.15, r: 5 },
  { kind: "Mail catcher", apps: "Mailpit · MailHog", color: "var(--moss)", x: 1.05, y: 0.1, r: -5 },
  {
    kind: "Local domains",
    apps: "nginx · Caddy · hosts file",
    color: "var(--rose)",
    x: -0.6,
    y: 0.85,
    r: 7,
  },
  { kind: "Load tester", apps: "k6 · JMeter", color: "var(--clay-light)", x: 0.65, y: 0.85, r: -6 },
];

const replaces = ["API client", "Proxy", "Mocks", "Capture", "Mail", "Load runs"];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * A pinned scene: six cards for six separate tools drift together as you scroll and collapse into the
 * Bifurc mark. `--e` drives the gathering, `--f` the reveal of the mark.
 */
export function Toolbelt() {
  const ref = useScrollProgress<HTMLElement>("sticky", (p) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--e", easeInOut(clamp((p - 0.05) / 0.55)).toFixed(4));
    el.style.setProperty("--f", clamp((p - 0.55) / 0.25).toFixed(4));
  });

  return (
    <section
      ref={ref}
      aria-label="Six tools replaced by one"
      className="relative h-[260vh]"
      style={{ "--p": 0, "--e": 0, "--f": 0 } as CSSProperties}
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div
          className="absolute inset-x-0 top-[9vh] px-5 text-center"
          style={{ opacity: "calc(1 - var(--f) * 2)" }}
        >
          <p className="text-sm font-medium text-muted-foreground">Your setup today</p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-balance text-3xl font-semibold sm:text-5xl">
            Six tools. Six installs.{" "}
            <span className="text-muted-foreground">Six places your data lives.</span>
          </h2>
        </div>

        {tools.map((tool) => (
          <div
            key={tool.kind}
            className="absolute left-1/2 top-1/2 w-36 rounded-xl border bg-card/90 p-3 shadow-2xl backdrop-blur sm:w-60 sm:p-4"
            style={
              {
                "--x": `calc(${tool.x} * min(27vw, 430px))`,
                "--y": `calc(${tool.y} * min(28vh, 250px))`,
                borderColor: `color-mix(in oklab, ${tool.color} 45%, var(--border))`,
                transform:
                  "translate(-50%, -50%) translate(calc(var(--x) * (1 - var(--e))), calc(var(--y) * (1 - var(--e)) + 4vh)) " +
                  `rotate(calc(${tool.r}deg * (1 - var(--e)))) scale(calc(1 - var(--e) * 0.7))`,
                opacity: "calc(1 - var(--f) * 1.6)",
              } as CSSProperties
            }
          >
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ background: tool.color }} />
              <span className="text-sm font-semibold sm:text-base">{tool.kind}</span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-muted-foreground sm:text-xs">
              {tool.apps}
            </p>
            <div className="mt-3 hidden gap-1 sm:flex">
              <span className="h-1.5 w-10 rounded-full bg-secondary" />
              <span className="h-1.5 w-6 rounded-full bg-secondary" />
              <span className="h-1.5 w-14 rounded-full bg-secondary" />
            </div>
          </div>
        ))}

        <div
          className="relative flex flex-col items-center px-5 text-center"
          style={{
            opacity: "var(--f)",
            transform: "translateY(4vh) scale(calc(0.6 + var(--f) * 0.4))",
          }}
        >
          <img
            src="/logo.svg"
            alt=""
            className="size-24 rounded-[1.6rem] shadow-2xl sm:size-32 sm:rounded-[2rem]"
          />
          <p className="font-display mt-6 text-5xl font-semibold sm:text-7xl">
            Or <span className="text-foreground">one.</span>
          </p>
          <ul className="mt-6 flex max-w-xl flex-wrap justify-center gap-2">
            {replaces.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            One workspace of plain files in git. The request you just watched fail is one click from
            being replayed, saved or mocked.
          </p>
        </div>
      </div>
    </section>
  );
}
