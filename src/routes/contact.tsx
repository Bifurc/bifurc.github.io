import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_FORM_ENDPOINT, REPORT_BUG_URL } from "@/lib/site";
import { seo } from "@/lib/seo";

const title = "Contact Bifurc — talk to the team";
const description =
  "Send a note about licensing, partnerships or feedback. Bugs and questions go to GitHub issues.";

const topics = [
  "A license other than the AGPL",
  "Telling us your company uses Bifurc",
  "Partnerships and integrations",
  "Product feedback",
];

export const Route = createFileRoute("/contact")({
  head: () => seo({ title, description, path: "/contact" }),
  component: Contact,
});

type SendStatus = { kind: "idle" | "sending" } | { kind: "sent" | "error"; message: string };

function Contact() {
  const [status, setStatus] = useState<SendStatus>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!CONTACT_FORM_ENDPOINT) {
      setStatus({
        kind: "error",
        message:
          "The form isn't available on this copy of the site. Please open a GitHub issue instead.",
      });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (data.ok) {
        form.reset();
        setStatus({ kind: "sent", message: "Thanks! Your message was sent." });
      } else {
        setStatus({
          kind: "error",
          message: data.error?.message ?? "Couldn't send your message. Please try again.",
        });
      }
    } catch {
      setStatus({ kind: "error", message: "Couldn't send your message. Please try again." });
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-20">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative overflow-hidden rounded-lg border border-border bg-surface p-8 sm:p-10">
          <p className="text-sm font-medium text-muted-foreground">Contact</p>
          <h1 className="mt-4 max-w-xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Contact Bifurc
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Send a message about licensing, partnerships, or product feedback. Bifurc is a free open
            source project, so there is no personal support.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Found a bug or have a question?{" "}
            <a
              href={REPORT_BUG_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline-offset-4 hover:underline"
            >
              Report it on GitHub
            </a>{" "}
            so it can be tracked in the open.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {topics.map((topic, index) => (
              <div key={topic} className="rounded-lg border border-border bg-background/60 p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-xs text-primary">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-medium">{topic}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel rounded-lg p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Send a message</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">Tell us what you need</h2>
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input id="name" name="name" autoComplete="name" placeholder="Jane Doe" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Work email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  required
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="company" className="text-sm font-medium">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Acme Studio"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="topic" className="text-sm font-medium">
                  Topic
                </label>
                <div className="relative">
                  <select
                    id="topic"
                    name="topic"
                    defaultValue="Support and bug reports"
                    className="flex h-11 w-full appearance-none rounded-md border border-input bg-transparent px-3 py-2 pr-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic} className="bg-card text-foreground">
                        {topic}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
                    <ArrowRight className="size-4 rotate-90" />
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                rows={7}
                placeholder="Use case, questions, or anything else helpful."
                required
              />
            </div>

            {(status.kind === "sent" || status.kind === "error") && (
              <p
                role={status.kind === "error" ? "alert" : "status"}
                className={`rounded-lg border p-4 text-sm leading-relaxed ${
                  status.kind === "error"
                    ? "border-destructive/40 text-destructive"
                    : "border-border text-foreground"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                There is no email address, and no guaranteed reply.
              </p>
              <Button
                type="submit"
                size="lg"
                className="sm:min-w-44"
                disabled={status.kind === "sending"}
              >
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>
        </section>
      </div>

      <section className="mt-14 rounded-lg border border-border bg-surface-2 p-8 sm:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">About us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Developer software, built for people shipping from localhost all day
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              Bifurc comes from a practical dev-tools mindset: fewer config files, fewer browser
              warnings, fewer "what port is that on?" moments. If you want the fuller story behind
              the product, the principles and the roadmap posture, the About page now covers it
              properly.
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link to="/about">Read about Bifurc</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
