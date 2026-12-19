"use client";

import {
  type ComponentType,
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { Archive, Check, Copy, Package, Sparkles, TerminalSquare } from "lucide-react";
import {
  AppleIcon,
  ChromeIcon,
  DebianIcon,
  FirefoxIcon,
  LinuxIcon,
  MicrosoftStoreIcon,
  WindowsIcon,
} from "@/components/site/BrandIcons";
import { TermsAcceptanceDialog } from "@/components/site/TermsAcceptanceDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type ReleaseAsset, useReleaseStats } from "@/lib/release-stats";
import {
  CHROME_EXTENSION_LABEL,
  CHROME_EXTENSION_URL,
  FIREFOX_EXTENSION_LABEL,
  FIREFOX_EXTENSION_URL,
  LATEST_RELEASE_URL,
  MICROSOFT_STORE_INSTALLER_URL,
  MICROSOFT_STORE_URL,
  UNIX_INSTALL_COMMAND,
  WINGET_INSTALL_COMMAND,
} from "@/lib/site";
import { cn } from "@/lib/utils";

type IconComponent = ComponentType<{ className?: string }>;

/**
 * How a visitor gets the app or the extension:
 * - `store`: the Microsoft Store page, or a browser's extension store
 * - `store-installer`: Microsoft's signed installer for the Store build
 * - `command`: an install command copied (winget, or install.sh)
 * - `offline`: an installer file from the GitHub release, once the terms are accepted
 */
type InstallChannel = "store" | "store-installer" | "command" | "offline";

type Variant = {
  id: string;
  name: string;
  detail: string;
  icon: IconComponent;
  /** `windows`, `macos`, `linux`, `chrome` or `firefox`: what it installs on. */
  target: string;
  channel: InstallChannel;
} &
  /** `offline` links are files from the GitHub release, so the terms of use gate applies. */
  (
    | { cta: string; href: string; command?: never }
    /** Installed by pasting a command into a terminal instead of following a link. */
    | { command: string; cta?: never; href?: never }
  );

type Group = {
  key: string;
  label: string;
  caption: string;
  icon: IconComponent;
  variants: Variant[];
};

type PlatformKey = "windows" | "macos" | "linux";
type BrowserKey = "chrome" | "firefox";

type Detected = {
  platform: PlatformKey | null;
  browser: BrowserKey | null;
  /** Human label for what was detected, such as "Windows" or "Firefox". */
  platformLabel: string | null;
  browserLabel: string | null;
};

/** What every action needs from the page; where the action sits is passed to it directly. */
const ActionContext = createContext<{
  onGated: (variant: Variant) => void;
}>({ onGated: () => {} });

/** The latest release's download for a file name, or the release page until the asset list loads. */
function assetUrl(assets: ReleaseAsset[], pattern: RegExp): string {
  return assets.find((asset) => pattern.test(asset.name))?.url ?? LATEST_RELEASE_URL;
}

/** Package-style glyphs that have no brand logo of their own, tinted so each reads as distinct. */
function tinted(Icon: typeof Package, className: string): IconComponent {
  return function TintedIcon({ className: extra }) {
    return <Icon className={cn(className, extra)} aria-hidden />;
  };
}

const InstallerIcon = tinted(Package, "text-sky-500");
const TerminalIcon = tinted(TerminalSquare, "text-emerald-500");
const ZipIcon = tinted(Archive, "text-amber-500");
const AppImageIcon = tinted(Sparkles, "text-violet-500");
const TarIcon = tinted(Archive, "text-slate-500");

/**
 * The main ways in are signed channels and install commands. Our own installer files are not
 * code-signed, so SmartScreen and Gatekeeper stopped most people who downloaded them; Windows and
 * Linux keep the portable zip and the Linux packages as offline installers, and macOS is the install command
 * only.
 */
const groups: Group[] = [
  {
    key: "windows",
    label: "Windows",
    caption: "Windows 10 and 11",
    icon: WindowsIcon,
    variants: [
      {
        id: "windows-winget",
        name: "winget",
        detail: "The Store build from a terminal, with the bifurc command on PATH.",
        command: WINGET_INSTALL_COMMAND,
        icon: TerminalIcon,
        target: "windows",
        channel: "command",
      },
      {
        id: "windows-store",
        name: "Microsoft Store",
        detail: "The same build from its Store page. Installs and updates itself, no admin prompt.",
        cta: "Get it from Microsoft Store",
        href: MICROSOFT_STORE_URL,
        icon: MicrosoftStoreIcon,
        target: "windows",
        channel: "store",
      },
      {
        id: "windows-installer",
        name: "Installer",
        detail:
          "Signed by Microsoft. Installs the Store build without opening the Store, and keeps it updated.",
        cta: "Download installer",
        href: MICROSOFT_STORE_INSTALLER_URL,
        icon: InstallerIcon,
        target: "windows",
        channel: "store-installer",
      },
    ],
  },
  {
    key: "macos",
    label: "macOS",
    caption: "Macs with Apple silicon (M-series)",
    icon: AppleIcon,
    variants: [
      {
        id: "macos-command",
        name: "Terminal",
        detail: "Copies Bifurc to Applications and puts the bifurc command on PATH.",
        command: UNIX_INSTALL_COMMAND,
        icon: TerminalIcon,
        target: "macos",
        channel: "command",
      },
    ],
  },
  {
    key: "linux",
    label: "Linux",
    caption: "Debian, Ubuntu and most other distributions",
    icon: LinuxIcon,
    variants: [
      {
        id: "linux-command",
        name: "Terminal",
        detail:
          "Installs the .deb through apt on Debian and Ubuntu, or a per-user copy without sudo everywhere else.",
        command: UNIX_INSTALL_COMMAND,
        icon: TerminalIcon,
        target: "linux",
        channel: "command",
      },
    ],
  },
  {
    key: "chrome",
    label: "Chrome",
    caption: "Also installs in Edge, Brave and other Chromium browsers",
    icon: ChromeIcon,
    variants: [
      {
        id: "chrome-extension",
        name: "Bifurc Companion",
        detail: "Proxy toggle, DevTools capture and one-click mocks, straight from the browser.",
        cta: CHROME_EXTENSION_LABEL,
        href: CHROME_EXTENSION_URL,
        icon: ChromeIcon,
        target: "chrome",
        channel: "store",
      },
    ],
  },
  {
    key: "firefox",
    label: "Firefox",
    caption: "From Firefox Add-ons",
    icon: FirefoxIcon,
    variants: [
      {
        id: "firefox-extension",
        name: "Bifurc Companion",
        detail: "Proxy toggle, DevTools capture and one-click mocks, straight from the browser.",
        cta: FIREFOX_EXTENSION_LABEL,
        href: FIREFOX_EXTENSION_URL,
        icon: FirefoxIcon,
        target: "firefox",
        channel: "store",
      },
    ],
  },
];

/** Installer files from the latest release, for machines without the Store or a terminal at hand. */
function offlineGroupsFor(assets: ReleaseAsset[]): Group[] {
  return [
    {
      key: "windows-offline",
      label: "Windows",
      caption: "x64, portable",
      icon: WindowsIcon,
      variants: [
        {
          id: "windows-zip",
          name: "Portable (.zip)",
          detail: "Unzip anywhere and run. Nothing is installed or registered.",
          cta: "Download .zip",
          href: assetUrl(assets, /-win-x64\.zip$/i),
          icon: ZipIcon,
          target: "windows",
          channel: "offline",
        },
      ],
    },
    {
      key: "linux-offline",
      label: "Linux",
      caption: "x86_64",
      icon: LinuxIcon,
      variants: [
        {
          id: "linux-deb",
          name: "Debian / Ubuntu (.deb)",
          detail: "Install with sudo apt install ./file.deb.",
          cta: "Download .deb",
          href: assetUrl(assets, /_amd64\.deb$/i),
          icon: DebianIcon,
          target: "linux",
          channel: "offline",
        },
        {
          id: "linux-appimage",
          name: "AppImage",
          detail: "Runs on most distributions. Make it executable and launch it.",
          cta: "Download AppImage",
          href: assetUrl(assets, /x86_64\.AppImage$/i),
          icon: AppImageIcon,
          target: "linux",
          channel: "offline",
        },
        {
          id: "linux-tar",
          name: "Tarball (.tar.gz)",
          detail: "The app as a plain folder, for setups the others don't fit.",
          cta: "Download .tar.gz",
          href: assetUrl(assets, /-linux-x86_64\.tar\.gz$/i),
          icon: TarIcon,
          target: "linux",
          channel: "offline",
        },
      ],
    },
  ];
}

const DESKTOP_KEYS: PlatformKey[] = ["windows", "macos", "linux"];
const BROWSER_KEYS: BrowserKey[] = ["chrome", "firefox"];

/** The best way in for each platform: Microsoft's signed installer on Windows, the install command elsewhere. */
const RECOMMENDED_APP: Record<PlatformKey, string> = {
  windows: "windows-installer",
  macos: "macos-command",
  linux: "linux-command",
};
const RECOMMENDED_IDS = new Set(Object.values(RECOMMENDED_APP));

/** What the visitor is running, as far as the user agent says. Android reports Linux too. */
function detectEnvironment(): Detected {
  const ua = navigator.userAgent;
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua);

  let platform: PlatformKey | null = null;
  let platformLabel: string | null = null;
  if (/Windows/i.test(ua)) {
    platform = "windows";
    platformLabel = "Windows";
  } else if (/Mac OS X|Macintosh/i.test(ua) && !mobile) {
    platform = "macos";
    platformLabel = "macOS";
  } else if (/Linux|X11|CrOS/i.test(ua) && !mobile) {
    platform = "linux";
    platformLabel = "Linux";
  }

  // Mobile browsers can't install the extension, so offer nothing there.
  let browser: BrowserKey | null = null;
  let browserLabel: string | null = null;
  if (!mobile) {
    if (/Firefox\//i.test(ua)) {
      browser = "firefox";
      browserLabel = "Firefox";
    } else if (/Chrome\/|Chromium\//i.test(ua)) {
      browser = "chrome";
      browserLabel = /Edg\//i.test(ua) ? "Edge" : /OPR\//i.test(ua) ? "Opera" : "Chrome";
    }
  }

  return { platform, browser, platformLabel, browserLabel };
}

const ctaClassName =
  "inline-flex shrink-0 items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90";

function CommandBox({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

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
    <div className="flex w-full items-center gap-2 rounded-md border border-border bg-surface-2 py-2 pl-4 pr-2">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-sm">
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
  );
}

function VariantAction({ variant, className }: { variant: Variant; className?: string }) {
  const { onGated } = useContext(ActionContext);
  const classes = cn(ctaClassName, className);

  if (variant.command !== undefined) {
    return <CommandBox command={variant.command} />;
  }

  if (variant.channel === "offline") {
    return (
      <button type="button" onClick={() => onGated(variant)} className={classes}>
        {variant.cta}
      </button>
    );
  }

  return (
    <a href={variant.href} target="_blank" rel="noreferrer noopener" className={classes}>
      {variant.cta}
    </a>
  );
}

function IconTile({ icon: Icon, size = "md" }: { icon: IconComponent; size?: "md" | "lg" }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2",
        size === "lg" ? "size-12" : "size-10",
      )}
    >
      <Icon className={size === "lg" ? "size-7" : "size-6"} />
    </span>
  );
}

function VariantCard({ variant }: { variant: Variant }) {
  const recommended = RECOMMENDED_IDS.has(variant.id);
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-lg border bg-surface p-5",
        recommended ? "border-primary/40" : "border-border",
        variant.command === undefined && "sm:flex-row sm:items-center sm:justify-between",
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <IconTile icon={variant.icon} />
        <div className="min-w-0">
          <h4 className="flex flex-wrap items-center gap-2 text-base font-medium">
            {variant.name}
            {recommended ? (
              <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-xs text-primary">
                Recommended
              </span>
            ) : null}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{variant.detail}</p>
        </div>
      </div>
      <VariantAction variant={variant} />
    </div>
  );
}

const sectionHeadingClassName = "text-sm font-medium text-muted-foreground";

function groupOf(key: string): Group {
  return groups.find((group) => group.key === key)!;
}

/** One tab per platform or browser; the visitor's own opens first and the rest are a click away. */
function GroupTabs<K extends string>({
  id,
  title,
  description,
  keys,
  value,
  onValueChange,
  detectedLabel,
  panel,
}: {
  id: string;
  title: string;
  description: string;
  keys: K[];
  value: K;
  onValueChange: (key: K) => void;
  detectedLabel: string | null;
  panel: (key: K) => ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-heading`} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        {detectedLabel ? (
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Check className="size-3.5 text-primary" />
            Detected {detectedLabel}
          </p>
        ) : null}
      </div>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <Tabs value={value} onValueChange={(next) => onValueChange(next as K)} className="mt-5">
        <TabsList>
          {keys.map((key) => {
            const group = groupOf(key);
            return (
              <TabsTrigger key={key} value={key} className="gap-2">
                <group.icon className="size-4" />
                {group.label}
              </TabsTrigger>
            );
          })}
        </TabsList>
        {keys.map((key) => (
          <TabsContent key={key} value={key} className="mt-4">
            <p className="text-xs text-muted-foreground">{groupOf(key).caption}</p>
            {panel(key)}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function PlatformPanel({ platform, offline }: { platform: PlatformKey; offline: Variant[] }) {
  return (
    <>
      <div className="mt-3 space-y-3">
        {groupOf(platform).variants.map((variant) => (
          <VariantCard key={variant.id} variant={variant} />
        ))}
      </div>
      {offline.length ? (
        <>
          <h3 className={cn("mt-8", sectionHeadingClassName)}>Offline installers</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The files themselves, for machines without the options above at hand.
            {platform === "windows"
              ? " The zip is not code-signed, so Windows warns before running it; the options above don't."
              : null}{" "}
            Every file, older releases included, is on the{" "}
            <a
              href={LATEST_RELEASE_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline-offset-4 hover:underline"
            >
              release page
            </a>
            .
          </p>
          <div className="mt-4 space-y-3">
            {offline.map((variant) => (
              <VariantCard key={variant.id} variant={variant} />
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}

/**
 * The desktop app and the extension, each in tabs that open on the visitor's own system and browser,
 * with every way to install on it: signed installer, store, command and offline files.
 *
 * Store links are plain links so they stay crawlable and openable in a new tab;
 * offline installer files (served from the public releases repo) ask for terms
 * acceptance first.
 */
export function DownloadOptions() {
  const { assets } = useReleaseStats();
  const offlineVariants = offlineGroupsFor(assets).flatMap((group) => group.variants);
  const [detected, setDetected] = useState<Detected | null>(null);
  // Windows and Chrome until detection runs, and for systems it can't tell.
  const [platform, setPlatform] = useState<PlatformKey>("windows");
  const [browser, setBrowser] = useState<BrowserKey>("chrome");
  const [pending, setPending] = useState<{ variant: Variant } | null>(null);

  // The page is server-rendered without knowing the visitor's system, so detect after mount.
  useEffect(() => {
    const found = detectEnvironment();
    setDetected(found);
    if (found.platform) setPlatform(found.platform);
    if (found.browser) setBrowser(found.browser);
  }, []);

  return (
    <ActionContext.Provider value={{ onGated: (variant) => setPending({ variant }) }}>
      <div className="space-y-14">
        <GroupTabs
          id="desktop"
          title="Desktop app"
          description="Every way to install it on each system, offline installers included."
          keys={DESKTOP_KEYS}
          value={platform}
          onValueChange={setPlatform}
          detectedLabel={detected?.platformLabel ?? null}
          panel={(key) => (
            <PlatformPanel
              platform={key}
              offline={offlineVariants.filter((variant) => variant.target === key)}
            />
          )}
        />
        <GroupTabs
          id="extension"
          title="Browser extension"
          description="Optional. Pairs your browser with the desktop app."
          keys={BROWSER_KEYS}
          value={browser}
          onValueChange={setBrowser}
          detectedLabel={detected?.browserLabel ?? null}
          panel={(key) => (
            <div className="mt-3 space-y-3">
              {groupOf(key).variants.map((variant) => (
                <VariantCard key={variant.id} variant={variant} />
              ))}
            </div>
          )}
        />
      </div>

      <TermsAcceptanceDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) {
            setPending(null);
          }
        }}
        targetLabel={pending?.variant.name ?? "this download"}
        onAccept={() => {
          if (pending?.variant.href) {
            window.open(pending.variant.href, "_blank", "noopener,noreferrer");
          }
        }}
      />
    </ActionContext.Provider>
  );
}
