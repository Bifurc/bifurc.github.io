import { useEffect, useRef, useState } from "react";
import { Bot, ShieldCheck, TerminalSquare } from "lucide-react";
import { useInView, usePrefersReducedMotion } from "@/hooks/use-motion";
import { Eyebrow, Reveal } from "./Reveal";

type Line = { command: string; output: { text: string; tone?: string }[] };

/** Output lines follow the formats in src/content/docs/agents.md. */
const session: Line[] = [
  {
    command: 'bifurc requests send "Create user"',
    output: [{ text: "201 Created · 142ms · 4.2KB json · tests 3/3 ✓", tone: "text-moss" }],
  },
  {
    command: 'bifurc flows run "Checkout"',
    output: [
      { text: "✓ Login            200 · 88ms", tone: "text-moss" },
      { text: "✓ Add to cart      201 · 64ms", tone: "text-moss" },
      { text: "✓ Pay              200 · 210ms", tone: "text-moss" },
      { text: "passed", tone: "font-semibold text-moss" },
    ],
  },
  { command: "bifurc mail last --otp", output: [{ text: "482913", tone: "text-sun" }] },
  {
    command: 'bifurc --session agent requests send "Delete order" --env prod',
    output: [{ text: "denied by policy no-prod-writes (exit 7)", tone: "text-rose" }],
  },
  {
    command: "bifurc agent init",
    output: [{ text: "cheat sheet added to AGENTS.md", tone: "text-sea" }],
  },
];

/** Types the session out once the terminal scrolls into view. */
function useTypedSession(start: boolean, instant: boolean) {
  const [lineIndex, setLineIndex] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!start || lineIndex >= session.length) return;
    if (instant) {
      setLineIndex(session.length);
      return;
    }
    const command = session[lineIndex]?.command ?? "";
    const id =
      chars < command.length
        ? setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 30)
        : setTimeout(() => {
            setLineIndex((i) => i + 1);
            setChars(0);
          }, 650);
    return () => clearTimeout(id);
  }, [start, instant, lineIndex, chars]);

  return { lineIndex, chars };
}

const points = [
  {
    icon: TerminalSquare,
    title: "Same engine as the app",
    body: "Every saved request, mock and flow, with the same verbs: list, show, create, update and run.",
  },
  {
    icon: ShieldCheck,
    title: "Exit codes that mean something",
    body: "One line per result, JSON when you ask, and a code that says what failed. Drop it straight into CI.",
  },
  {
    icon: Bot,
    title: "Guardrails for AI agents",
    body: "bifurc --mcp exposes it all as an MCP server. A policy file blocks calls, or holds them until you approve.",
  },
];

export function TerminalDemo() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const reduced = usePrefersReducedMotion();
  const { lineIndex, chars } = useTypedSession(inView, reduced);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lineIndex, chars]);

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-28 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal>
            <Eyebrow>Command line</Eyebrow>
            <h2 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
              Your terminal. Your CI. Your agent.
            </h2>
          </Reveal>
          <ul className="mt-10 space-y-7">
            {points.map((point, i) => (
              <Reveal as="li" key={point.title} delay={i * 100} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-sea">
                  <point.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-medium">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal variant="right" className="min-w-0">
          <div
            ref={ref}
            className="app-shadow overflow-hidden rounded-2xl border border-border bg-[#0b0d0f]"
          >
            <div className="flex items-center gap-2 border-b border-border bg-titlebar px-4 py-3">
              <span className="size-3 rounded-full bg-rose/80" />
              <span className="size-3 rounded-full bg-sun/80" />
              <span className="size-3 rounded-full bg-moss/80" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">
                ~/acme-api — bifurc
              </span>
            </div>
            {/* Fixed height so typing never shifts the page; older lines scroll off the top like a real
                terminal. Screen readers get the full transcript. */}
            <div
              ref={screen}
              className="h-[24rem] overflow-hidden p-5 font-mono text-[13px] leading-relaxed"
            >
              <div className="sr-only">
                {session
                  .map((line) => `$ ${line.command}\n${line.output.map((o) => o.text).join("\n")}`)
                  .join("\n")}
              </div>
              <div aria-hidden>
                {session.slice(0, lineIndex + 1).map((line, i) => {
                  const done = i < lineIndex;
                  const typed = done ? line.command : line.command.slice(0, chars);
                  return (
                    <div key={line.command} className="mb-3">
                      <p className="whitespace-pre-wrap break-all">
                        <span className="text-foreground">❯ </span>
                        {typed}
                        {!done && (
                          <span className="animate-caret ml-px inline-block h-4 w-2 translate-y-0.5 bg-foreground/80" />
                        )}
                      </p>
                      {done &&
                        line.output.map((out) => (
                          <p
                            key={out.text}
                            className={`animate-[word-in_0.3s_ease-out_both] whitespace-pre ${out.tone ?? ""}`}
                          >
                            {out.text}
                          </p>
                        ))}
                    </div>
                  );
                })}
                {lineIndex >= session.length && (
                  <p>
                    <span className="text-foreground">❯ </span>
                    <span className="animate-caret inline-block h-4 w-2 translate-y-0.5 bg-foreground/80" />
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
