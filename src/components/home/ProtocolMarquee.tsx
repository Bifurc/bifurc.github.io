const protocols = [
  "REST",
  "GraphQL",
  "gRPC",
  "SOAP",
  "WebSocket",
  "SSE",
  "Socket.IO",
  "MCP",
  "Webhooks",
  "SMTP",
];

/** The protocols Bifurc speaks, rolling past in a band between the hero and the story. */
export function ProtocolMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {protocols.map((protocol) => (
        <li key={protocol} className="flex items-center">
          <span className="px-6 text-2xl font-medium text-muted-foreground sm:px-10 sm:text-3xl">
            {protocol}
          </span>
          <span className="size-1 rounded-full bg-border" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Supported protocols"
      className="relative overflow-hidden border-y border-border bg-surface py-6 sm:py-8"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent" />
    </section>
  );
}
