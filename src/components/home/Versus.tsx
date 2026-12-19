import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal } from "./Reveal";

type Cell = boolean | string;

/**
 * Kept to what src/content/compare/postman.md states; Bruno cells only where it is plainly true.
 * Size and memory were measured, not quoted: see the footnote under the table.
 */
/** The headline rows only; /compare/postman has the full table. */
const rows: { label: string; bifurc: Cell; postman: Cell; bruno: Cell }[] = [
  { label: "Free for your whole team", bifurc: true, postman: "1 user on free", bruno: true },
  { label: "Install size", bifurc: "91 MB", postman: "535 MB", bruno: "untested" },
  { label: "Memory while idle", bifurc: "~90 MB", postman: "~940 MB", bruno: "untested" },
  { label: "Serve a live URL from another place", bifurc: true, postman: false, bruno: false },
  { label: "Mocks with no URL change", bifurc: true, postman: false, bruno: false },
  { label: "Custom *.localhost domains", bifurc: true, postman: false, bruno: false },
  { label: "Fault injection, record & replay", bifurc: true, postman: false, bruno: false },
  { label: "Local mail inbox", bifurc: true, postman: false, bruno: false },
];

function Value({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (typeof value === "string") {
    return (
      <span
        className={cn(
          "font-mono text-[10px] sm:text-xs",
          highlight ? "font-semibold" : "text-muted-foreground",
        )}
      >
        {value}
      </span>
    );
  }
  return value ? (
    <Check
      className={cn("size-5", highlight ? "text-clay" : "text-foreground/70")}
      strokeWidth={2.5}
      aria-label="Yes"
    />
  ) : (
    <Minus className="size-5 text-muted-foreground/50" aria-label="No" />
  );
}

export function Versus() {
  return (
    <section className="paper relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <Eyebrow className="text-clay">Head to head</Eyebrow>
            <h2 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl">
              Everything they do. Then some.
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              REST, GraphQL, gRPC, WebSocket, SSE, Socket.IO, MCP and SOAP, with flows, scripts,
              tests, environments, vaults and an audit log. Then the proxy rules, the mocks and the
              inbox that an API client never had.
            </p>
            <p className="mt-8 text-sm text-muted-foreground">
              Moving over? Paste a cURL command and Bifurc fills in the request.
            </p>
          </Reveal>

          <Reveal variant="scale" delay={120}>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-40px_rgb(28_32_36/0.45)]">
              <table className="w-full table-fixed text-left text-[13px] sm:text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-3 py-3 font-normal text-muted-foreground sm:px-5 sm:py-4">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th className="relative w-[4.5rem] bg-[#1c2024] px-1 py-3 text-center text-[#f3f0e8] sm:w-28 sm:px-4 sm:py-4">
                      <span className="flex flex-col items-center justify-center gap-1 text-xs font-semibold sm:flex-row sm:gap-2 sm:text-sm">
                        <img src="/logo.svg" alt="" className="size-5 rounded" />
                        Bifurc
                      </span>
                    </th>
                    <th className="w-[4.5rem] px-1 py-3 text-center text-xs font-medium sm:w-28 sm:px-4 sm:py-4 sm:text-sm">
                      Postman
                    </th>
                    <th className="w-[4.5rem] px-1 py-3 text-center text-xs font-medium sm:w-28 sm:px-4 sm:py-4 sm:text-sm">
                      Bruno
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <Reveal
                      as="tr"
                      key={row.label}
                      delay={i * 40}
                      variant="left"
                      className="border-b border-border last:border-0"
                    >
                      <td className="px-3 py-3 leading-snug sm:px-5 sm:py-3.5">{row.label}</td>
                      <td className="bg-clay/10 px-1 py-3 sm:px-4 sm:py-3.5">
                        <span className="flex justify-center">
                          <Value value={row.bifurc} highlight />
                        </span>
                      </td>
                      <td className="px-1 py-3 text-center sm:px-4 sm:py-3.5">
                        <span className="flex justify-center">
                          <Value value={row.postman} />
                        </span>
                      </td>
                      <td className="px-1 py-3 text-center sm:px-4 sm:py-3.5">
                        <span className="flex justify-center">
                          <Value value={row.bruno} />
                        </span>
                      </td>
                    </Reveal>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/compare/$slug"
                params={{ slug: "postman" }}
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Full Bifurc vs Postman comparison
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="text-center text-sm text-muted-foreground sm:text-right">
                Also vs{" "}
                <Link
                  to="/compare/$slug"
                  params={{ slug: "charles" }}
                  className="text-foreground underline underline-offset-4"
                >
                  Charles
                </Link>{" "}
                and{" "}
                <Link
                  to="/compare/$slug"
                  params={{ slug: "fiddler" }}
                  className="text-foreground underline underline-offset-4"
                >
                  Fiddler
                </Link>
              </p>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Size and memory measured on Windows 11 in October 2026, both apps idle; details in the
              full comparison. Postman, Bruno and other names are trademarks of their owners.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
