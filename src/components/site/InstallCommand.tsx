import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { UNIX_INSTALL_COMMAND, WINGET_INSTALL_COMMAND } from "@/lib/site";
import { cn } from "@/lib/utils";

type Os = "windows" | "macos" | "linux";

/**
 * One line in a terminal installs the latest release: winget installs the Store-signed build on Windows,
 * and /install.sh the release files on macOS and Linux.
 */
const commands: Record<Os, { label: string; shell: string; command: string }> = {
  windows: {
    label: "Windows",
    shell: "Terminal",
    command: WINGET_INSTALL_COMMAND,
  },
  macos: {
    label: "macOS",
    shell: "Terminal",
    command: UNIX_INSTALL_COMMAND,
  },
  linux: {
    label: "Linux",
    shell: "Terminal",
    command: UNIX_INSTALL_COMMAND,
  },
};
const order: Os[] = ["windows", "macos", "linux"];

function detectOs(): Os | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Windows/i.test(ua)) return "windows";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macos";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return null;
}

/** The install one-liner for the visitor's system, with tabs for the others. */
export function InstallCommand({ className }: { className?: string }) {
  const [os, setOs] = useState<Os>("windows");
  const [copied, setCopied] = useState(false);

  // The page is server-rendered without knowing the visitor's system, so detect after mount.
  useEffect(() => {
    const detected = detectOs();
    if (detected) setOs(detected);
  }, []);

  const { shell, command } = commands[os];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: the command is still there to select by hand.
    }
  };

  return (
    <div className={cn("w-full max-w-xl text-left", className)}>
      <div className="flex items-center justify-between gap-3">
        <div role="tablist" aria-label="Operating system" className="flex gap-1">
          {order.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={os === key}
              onClick={() => setOs(key)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                os === key
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {commands[key].label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-muted-foreground">{shell}</span>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-md border border-border bg-surface py-2 pl-4 pr-2">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-sm">
          <span className="select-none text-muted-foreground">
            {os === "windows" ? "> " : "$ "}
          </span>
          {command}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy install command"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>
    </div>
  );
}
