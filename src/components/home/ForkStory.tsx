import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal } from "./Reveal";

export type Step = {
  label: string;
  title: string;
  body: string;
  color: string;
  /** Which branch out of the proxy carries the request. */
  branch: "service" | "mock" | "cassette";
  capture?: boolean;
  fault?: boolean;
  response: { status: string; note: string; tone: string };
};

export const forkSteps: Step[] = [
  {
    label: "Name it",
    title: "Give every service a real name",
    body: "api.localhost goes to :3000, web.localhost to :5173, with HTTPS if you want it. Names ending in .localhost already point at your machine, so there's no hosts file to edit.",
    color: "var(--sea)",
    branch: "service",
    response: { status: "200 OK", note: "34 ms · from api :3000", tone: "var(--moss)" },
  },
  {
    label: "Watch it",
    title: "See every call as it happens",
    body: "Traffic from your browser, your app or the browser extension lands in Capture with headers, bodies and timing. Turn any captured call into a saved request or a mock.",
    color: "var(--moss)",
    branch: "service",
    capture: true,
    response: { status: "200 OK", note: "34 ms · captured", tone: "var(--moss)" },
  },
  {
    label: "Mock it",
    title: "Mock it without touching a URL",
    body: "Bifurc answers instead of the real service, or changes only the status, the body or the timing. Your app keeps calling the same URL. Turn the mock off and it's real again.",
    color: "var(--sun)",
    branch: "mock",
    response: { status: "200 OK", note: "2 ms · mocked, same URL", tone: "var(--sun)" },
  },
  {
    label: "Break it",
    title: "Break it on purpose",
    body: "Add latency, or fail 30% of calls with a 503, and find out what your retries and error screens really do before your users do.",
    color: "var(--rose)",
    branch: "service",
    fault: true,
    response: {
      status: "503 Service Unavailable",
      note: "fault on 30% of calls",
      tone: "var(--rose)",
    },
  },
  {
    label: "Replay it",
    title: "Record once, replay offline",
    body: "Record real answers into a cassette and replay them when the service is down, rate-limited, or you're on a plane.",
    color: "var(--plum)",
    branch: "cassette",
    response: { status: "200 OK", note: "1 ms · replayed from cassette", tone: "var(--plum)" },
  },
];

const paths = {
  trunk: "M130 192 H220",
  service: "M340 192 C 390 192, 390 82, 440 82",
  mock: "M340 192 H440",
  cassette: "M340 192 C 390 192, 390 302, 440 302",
  tap: "M280 234 V298",
};

const targets = [
  { key: "service", y: 60, title: "api", sub: ":3000" },
  { key: "mock", y: 170, title: "mock", sub: "users.json" },
  { key: "cassette", y: 280, title: "cassette", sub: "recorded" },
] as const;

export function ForkDiagram({ step }: { step: Step }) {
  const line = (d: string, active: boolean, color: string) => (
    <g>
      <path d={d} fill="none" stroke="var(--border)" strokeWidth="2" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 10"
        className="animate-flow transition-opacity duration-500"
        style={{ opacity: active ? 1 : 0 }}
      />
    </g>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-titlebar px-4 py-3 font-mono text-xs">
        <span className="rounded bg-moss/15 px-1.5 py-0.5 font-semibold text-moss">GET</span>
        <span className="truncate">https://api.localhost/users</span>
      </div>

      <svg
        viewBox="0 0 600 400"
        className="block h-auto w-full"
        role="img"
        aria-label={`${step.label}: ${step.title}`}
      >
        <g fontFamily="var(--font-mono)" fontSize="13">
          {line(paths.trunk, true, step.color)}
          {targets.map((t) => (
            <g key={t.key}>{line(paths[t.key], step.branch === t.key, step.color)}</g>
          ))}
          {line(paths.tap, Boolean(step.capture), "var(--moss)")}

          {/* your app */}
          <rect
            x="20"
            y="170"
            width="110"
            height="44"
            rx="10"
            fill="var(--surface-2)"
            stroke="var(--border)"
          />
          <text x="75" y="197" textAnchor="middle" fill="var(--foreground)">
            your app
          </text>

          {/* the proxy, drawn as the logo tile */}
          <rect
            x="220"
            y="150"
            width="120"
            height="84"
            rx="16"
            fill="#1c2024"
            stroke={step.color}
            strokeWidth="2"
            className="transition-[stroke] duration-500"
          />
          <g transform="translate(230 168) scale(0.19)" fill="none" strokeLinecap="round">
            <path
              d="M48 128H104C136 128 140 84 172 84H184M104 128C136 128 140 172 172 172H184"
              stroke="#F3F0E8"
              strokeWidth="16"
            />
            <circle cx="48" cy="128" r="14" fill="#F3F0E8" />
            <circle cx="196" cy="84" r="14" fill="#F3F0E8" />
            <circle cx="196" cy="172" r="12" fill="#1C2024" stroke="#5B8DEF" strokeWidth="7" />
          </g>
          <text
            x="274"
            y="198"
            fill="#F3F0E8"
            fontFamily="var(--font-sans)"
            fontWeight="600"
            fontSize="15"
          >
            Bifurc
          </text>

          {targets.map((t) => {
            const active = step.branch === t.key;
            const offline = step.branch === "cassette" && t.key === "service";
            return (
              <g
                key={t.key}
                className="transition-opacity duration-500"
                style={{ opacity: active ? 1 : 0.45 }}
              >
                <rect
                  x="440"
                  y={t.y}
                  width="140"
                  height="44"
                  rx="10"
                  fill="var(--surface-2)"
                  stroke={active ? step.color : "var(--border)"}
                  strokeWidth={active ? 2 : 1}
                />
                <text x="456" y={t.y + 19} fill="var(--foreground)">
                  {t.title}
                </text>
                <text x="456" y={t.y + 35} fill="var(--muted-foreground)" fontSize="11">
                  {offline ? "offline" : t.sub}
                </text>
              </g>
            );
          })}

          {/* the fault, a bolt on the branch to the real service */}
          <g className="transition-opacity duration-500" style={{ opacity: step.fault ? 1 : 0 }}>
            <circle cx="398" cy="128" r="15" fill="var(--rose)" />
            <path d="M400 118 L392 130 H399 L396 139 L405 126 H398 Z" fill="#0e1012" />
          </g>

          {/* the capture log */}
          <g
            className="transition-opacity duration-500"
            style={{ opacity: step.capture ? 1 : 0.3 }}
          >
            <rect
              x="170"
              y="298"
              width="220"
              height="86"
              rx="10"
              fill="var(--surface)"
              stroke={step.capture ? "var(--moss)" : "var(--border)"}
            />
            <text x="184" y="320" fill="var(--muted-foreground)" fontSize="11">
              CAPTURE
            </text>
            {[
              ["GET", "/users", "200"],
              ["POST", "/login", "201"],
              ["GET", "/cart", "200"],
            ].map(([method, path, status], i) => (
              <g
                key={path}
                className="transition-all duration-500"
                style={{
                  opacity: step.capture ? 1 : 0,
                  transform: step.capture ? "none" : "translateY(6px)",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <text x="184" y={340 + i * 16} fill="var(--moss)" fontSize="11">
                  {method}
                </text>
                <text x="228" y={340 + i * 16} fill="var(--foreground)" fontSize="11">
                  {path}
                </text>
                <text
                  x="376"
                  y={340 + i * 16}
                  textAnchor="end"
                  fill="var(--muted-foreground)"
                  fontSize="11"
                >
                  {status}
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>

      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2">
          <span
            className="size-2 rounded-full transition-colors duration-500"
            style={{ background: step.response.tone }}
          />
          <span
            key={step.response.status}
            className="animate-[word-in_0.35s_ease-out_both] font-semibold"
            style={{ color: step.response.tone }}
          >
            {step.response.status}
          </span>
        </span>
        <span
          key={step.response.note}
          className="animate-[word-in_0.35s_ease-out_both] truncate text-muted-foreground"
        >
          {step.response.note}
        </span>
      </div>
    </div>
  );
}

/** Watches each step's block and reports the one crossing the middle of the viewport. */
function useActiveStep(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset["step"]));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.slice(0, count).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [count]);
  return { refs, active };
}

export function ForkStory() {
  const { refs, active } = useActiveStep(forkSteps.length);

  return (
    <section className="relative border-y border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 pt-28">
        <Reveal className="max-w-3xl">
          <Eyebrow>Why it's different</Eyebrow>
          <h2 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
            Postman sends requests.{" "}
            <span className="text-foreground">Bifurc sits in the path.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            An API client only sees the calls you make by hand. Bifurc is also the proxy your app's
            traffic runs through, so it can name, watch, mock, break and replay the real thing.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-28 pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <ol>
          {forkSteps.map((step, i) => (
            <li
              key={step.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-step={i}
              className="flex min-h-0 flex-col justify-center py-10 lg:min-h-[75vh] lg:py-0"
            >
              <div
                className={cn(
                  "transition-all duration-500 lg:border-l-2 lg:pl-8",
                  active === i ? "lg:opacity-100" : "lg:opacity-35",
                )}
                style={{ borderColor: active === i ? step.color : "var(--border)" }}
              >
                <p className="font-mono text-sm" style={{ color: step.color }}>
                  0{i + 1} — {step.label}
                </p>
                <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
              {/* Small screens: each step carries its own diagram instead of the pinned one. */}
              <div className="mt-8 lg:hidden">
                <ForkDiagram step={step} />
              </div>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[14vh] flex h-[72vh] flex-col justify-center">
            <ForkDiagram step={forkSteps[active] ?? forkSteps[0]!} />
            <div className="mt-6 flex justify-center gap-2" aria-hidden>
              {forkSteps.map((step, i) => (
                <span
                  key={step.label}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{
                    width: active === i ? 32 : 8,
                    background: active === i ? step.color : "var(--border)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
