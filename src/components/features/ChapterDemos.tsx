import type { ReactNode } from "react";
import { Check, GitCommitHorizontal, Lock, Mail, Play, Upload } from "lucide-react";
import { ForkDiagram, forkSteps } from "@/components/home/ForkStory";
import { useInView, useLoop } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

/**
 * One looping animation per feature chapter, each acting out how that part of Bifurc works. They only
 * run while on screen, and hold their final frame for people who prefer reduced motion.
 */

function Frame({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-titlebar px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      {children}
    </div>
  );
}

const methodColor: Record<string, string> = {
  GET: "text-moss",
  POST: "text-foreground",
  PUT: "text-sun",
  DELETE: "text-rose",
  WS: "text-plum",
};

/* Route: listening ports get names, then HTTPS, then a health check. */
const services = [
  { port: 3000, process: "node", name: "api" },
  { port: 5173, process: "vite", name: "web" },
  { port: 7000, process: "auth-svc", name: "auth" },
];

function RouteDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useLoop(6, 1300, inView);
  const https = step >= 4;
  return (
    <Frame title="Services">
      <div ref={ref} className="space-y-3 p-5 font-mono text-[13px]">
        <p className="text-xs text-muted-foreground">Listening on this machine</p>
        {services.map((s, i) => {
          const mapped = step > i;
          return (
            <div key={s.port} className="flex items-center gap-3">
              <span className="shrink-0 whitespace-nowrap rounded-md border border-border bg-surface-2 px-2.5 py-2">
                :{s.port} <span className="text-muted-foreground">{s.process}</span>
              </span>
              <span className="relative h-px w-6 shrink-0 bg-border sm:w-10">
                <span
                  className="absolute inset-y-0 left-0 bg-sea transition-[width] duration-700"
                  style={{ width: mapped ? "100%" : "0%" }}
                />
              </span>
              <span
                className={cn(
                  "flex min-w-0 flex-1 items-center gap-1.5 rounded-md border px-2.5 py-2 transition-all duration-500",
                  mapped ? "border-sea/50 bg-sea/10 opacity-100" : "border-border opacity-30",
                )}
              >
                {https ? <Lock className="size-3.5 shrink-0 text-moss" /> : null}
                <span className="truncate">
                  <span className="hidden text-muted-foreground sm:inline">
                    {https ? "https://" : "http://"}
                  </span>
                  {s.name}.localhost
                </span>
              </span>
              <span
                className={cn(
                  "size-2 shrink-0 rounded-full transition-colors duration-500",
                  step >= 5 ? "animate-[pulse-dot_1.4s_ease-in-out_infinite] bg-moss" : "bg-border",
                )}
              />
            </div>
          );
        })}
        <p className="pt-2 text-xs text-muted-foreground">
          {step < 3
            ? "Mapping a port to a name…"
            : step < 5
              ? "Serving the names over HTTPS"
              : "Health checks passing"}
        </p>
      </div>
    </Frame>
  );
}

/* Watch: traffic streams into Capture; a proxy rule rewrites one call. */
const traffic = [
  { method: "GET", path: "web.localhost/", status: 200, ms: 12 },
  { method: "POST", path: "api.localhost/login", status: 201, ms: 84 },
  { method: "GET", path: "api.localhost/users", status: 200, ms: 31, rule: "script: add header" },
  { method: "WS", path: "api.localhost/live", status: 101, ms: 4 },
  { method: "PUT", path: "api.localhost/cart/7", status: 200, ms: 56 },
  { method: "GET", path: "acme.com/static/app.js", status: 200, ms: 9, rule: "→ localhost:5173" },
  { method: "DELETE", path: "api.localhost/cart/7", status: 500, ms: 120 },
  { method: "GET", path: "auth.localhost/me", status: 200, ms: 18, rule: "header set" },
];

function WatchDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useLoop(traffic.length * 2, 900, inView);
  // Newest first, five rows, each row keyed by its position in the endless stream so it slides in.
  const rows = Array.from({ length: 5 }, (_, i) => {
    const n = step - i;
    return n < 0 ? null : { n, ...traffic[n % traffic.length]! };
  }).filter((row) => row !== null);
  return (
    <Frame title="Capture">
      <div ref={ref} className="h-[17.5rem] p-3 font-mono text-[12.5px]">
        <div className="grid grid-cols-[4rem_1fr_3rem_3.5rem] px-2 pb-2 text-xs text-muted-foreground">
          <span>Method</span>
          <span>URL</span>
          <span>Status</span>
          <span className="text-right">Time</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.n}
            className="grid animate-[word-in_0.4s_ease-out_both] grid-cols-[4rem_1fr_3rem_3.5rem] items-center rounded-md px-2 py-2 odd:bg-surface-2/60"
          >
            <span className={methodColor[row.method]}>{row.method}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="truncate">{row.path}</span>
              {row.rule ? (
                <span className="shrink-0 rounded bg-plum/15 px-1.5 text-[11px] text-plum">
                  {row.rule}
                </span>
              ) : null}
            </span>
            <span
              className={
                row.status >= 500
                  ? "text-rose"
                  : row.status >= 300
                    ? "text-muted-foreground"
                    : "text-moss"
              }
            >
              {row.status}
            </span>
            <span className="text-right text-muted-foreground">{row.ms}ms</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* Mock & break: the same request answered by the service, a mock, a fault and a cassette. */
function MockDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const order = [0, 2, 3, 4];
  const step = useLoop(order.length, 2200, inView);
  return (
    <div ref={ref}>
      <ForkDiagram step={forkSteps[order[step]!]!} />
    </div>
  );
}

/* Send & chain: a flow signs up, waits for the mail, verifies with the code and checks the result. */
const nodes = [
  { label: "POST /signup", detail: "201 · 92ms" },
  { label: "Wait for mail", detail: "code 482913", icon: Mail },
  { label: "GET /verify?code={{otp}}", detail: "200 · 40ms" },
  { label: "Assert user.verified", detail: "true" },
];

function ChainDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useLoop(nodes.length + 2, 1100, inView);
  return (
    <Frame title="Flows — Sign up and verify">
      <div ref={ref} className="relative p-5 font-mono text-[13px]">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-clay/15 px-2 py-1 text-xs text-foreground">
            <Play className="size-3" /> Run
          </span>
          <span
            className={cn(
              "rounded-md px-2 py-1 text-xs transition-all duration-500",
              step > nodes.length ? "bg-moss/15 text-moss opacity-100" : "opacity-0",
            )}
          >
            passed · 4 steps
          </span>
        </div>
        <ol className="space-y-0">
          {nodes.map((node, i) => {
            const done = step > i;
            const running = step === i;
            return (
              <li key={node.label}>
                {i > 0 ? (
                  <span className="ml-5 block h-5 w-px bg-border">
                    <span
                      className="block w-px bg-moss transition-[height] duration-500"
                      style={{ height: step >= i ? "100%" : "0%" }}
                    />
                  </span>
                ) : null}
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors duration-500",
                    done
                      ? "border-moss/50 bg-moss/5"
                      : running
                        ? "border-sun/60 bg-sun/5"
                        : "border-border",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                      done
                        ? "border-moss bg-moss text-[#0e1012]"
                        : running
                          ? "border-sun"
                          : "border-border",
                    )}
                  >
                    {done ? (
                      <Check className="size-3" strokeWidth={3} />
                    ) : running ? (
                      <span className="size-1.5 animate-ping rounded-full bg-sun" />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{node.label}</span>
                  <span
                    className={cn(
                      "shrink-0 text-xs transition-opacity duration-500",
                      done ? "text-moss opacity-100" : "opacity-0",
                    )}
                  >
                    {node.detail}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Frame>
  );
}

/* Automate: the same workspace from a terminal, CI or an agent. */
const script = [
  { text: "$ bifurc wait http://api.localhost/health", tone: "" },
  { text: "ready", tone: "text-moss" },
  { text: '$ bifurc requests send "Create order" --expect-status 201', tone: "" },
  { text: "201 Created · 142ms · 4.2KB json · tests 3/3 ✓", tone: "text-moss" },
  { text: '$ bifurc --session agent requests send "Drop table" --env prod', tone: "" },
  { text: "denied by policy no-prod-writes (exit 7)", tone: "text-rose" },
  { text: "$ bifurc agent init", tone: "" },
  { text: "cheat sheet added to AGENTS.md", tone: "text-sea" },
];

function AutomateDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useLoop(script.length + 3, 800, inView);
  return (
    <Frame title="~/acme-api — bifurc" className="bg-[#0b0d0f]">
      <div
        ref={ref}
        className="h-[17.5rem] space-y-1.5 p-5 font-mono text-[12.5px] leading-relaxed"
      >
        {script.slice(0, step + 1).map((line, i) => (
          <p key={i} className={cn("animate-[word-in_0.3s_ease-out_both] break-all", line.tone)}>
            {line.text.startsWith("$") ? (
              <>
                <span className="text-foreground">❯</span>
                {line.text.slice(1)}
              </>
            ) : (
              line.text
            )}
          </p>
        ))}
        <span className="animate-caret inline-block h-4 w-2 bg-foreground/80" />
      </div>
    </Frame>
  );
}

/* Keep: switch environments, keep secrets in variables, and every change is a commit. */
const envs = [
  { name: "Development", baseUrl: "http://api.localhost", color: "text-moss" },
  { name: "Staging", baseUrl: "https://api.staging.acme.dev", color: "text-sun" },
];
const commits = [
  "Add Create order request",
  "Mock /users for the demo",
  "Raise checkout timeout",
  "Add staging environment",
];

function KeepDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useLoop(8, 1400, inView);
  const env = envs[Math.floor(step / 2) % 2]!;
  const shown = commits.slice(0, Math.min(commits.length, Math.floor(step / 2) + 1)).reverse();
  return (
    <Frame title="Workspace">
      <div ref={ref} className="grid gap-4 p-5 font-mono text-[12.5px] sm:grid-cols-2">
        <div className="space-y-2.5">
          <p className="text-xs text-muted-foreground">Environment</p>
          <p
            key={env.name}
            className={cn("animate-[word-in_0.35s_ease-out_both] font-semibold", env.color)}
          >
            ● {env.name}
          </p>
          <div className="rounded-lg border border-border">
            <div className="flex justify-between gap-2 border-b border-border px-3 py-2">
              <span className="text-muted-foreground">baseUrl</span>
              <span key={env.baseUrl} className="animate-[word-in_0.35s_ease-out_both] truncate">
                {env.baseUrl}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-muted-foreground">apiKey</span>
              <span className="flex items-center gap-1.5 text-plum">
                <Lock className="size-3" /> ••••••••
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Secrets are variables, not copies in every request.</p>
        </div>
        <div className="space-y-2.5">
          <p className="text-xs text-muted-foreground">History</p>
          {shown.map((commit, i) => (
            <div
              key={commit}
              className={cn(
                "flex items-center gap-2",
                i === 0 && "animate-[word-in_0.4s_ease-out_both]",
              )}
            >
              <GitCommitHorizontal
                className={cn(
                  "size-4 shrink-0",
                  i === 0 ? "text-foreground" : "text-muted-foreground",
                )}
              />
              <span className={cn("truncate", i !== 0 && "text-muted-foreground")}>{commit}</span>
            </div>
          ))}
          <p
            className={cn(
              "flex items-center gap-1.5 pt-1 text-xs transition-opacity duration-500",
              step >= 7 ? "text-moss opacity-100" : "opacity-0",
            )}
          >
            <Upload className="size-3" /> Published to github.com/acme/api
          </p>
        </div>
      </div>
    </Frame>
  );
}

export const chapterDemos = {
  route: RouteDemo,
  watch: WatchDemo,
  mock: MockDemo,
  chain: ChainDemo,
  automate: AutomateDemo,
  keep: KeepDemo,
};

export type ChapterKey = keyof typeof chapterDemos;
