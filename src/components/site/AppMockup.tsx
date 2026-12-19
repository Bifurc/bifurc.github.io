"use client";

import { useState } from "react";
import {
  Asterisk,
  Building2,
  ChevronsUpDown,
  CircleCheck,
  Cpu,
  EyeOff,
  FileText,
  Folder,
  GalleryVerticalEnd,
  Github,
  Globe,
  HardDrive,
  Heart,
  Inbox,
  LayoutGrid,
  Mail,
  Minus,
  Network,
  Replace,
  Search,
  Settings,
  Settings2,
  Square,
  SquareTerminal,
  X,
  type LucideIcon,
} from "lucide-react";
import { APP_VERSION } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The desktop app's window frame, redrawn in HTML: the title bar, the sidebar and the status bar. The sidebar
 * is interactive; each screen it switches to is a real screenshot of the app (breadcrumb and panels included),
 * so the content always matches the UI. Replace the files in public/screenshots/mockup/ to update them.
 */

export type MockScreen =
  | "services"
  | "healthbar"
  | "mappings"
  | "proxy-rules"
  | "capture"
  | "mail"
  | "requests"
  | "mocks"
  | "flows"
  | "environments"
  | "workspace"
  | "settings";

type NavItem = { label: string; icon: LucideIcon; screen?: MockScreen; count?: number };

const groups: { label: string; items: NavItem[] }[] = [
  {
    label: "Applications",
    items: [
      { label: "Services", icon: Cpu, screen: "services" },
      { label: "Health bar", icon: Heart, screen: "healthbar" },
    ],
  },
  {
    label: "Routing",
    items: [
      { label: "Mappings", icon: Replace, screen: "mappings", count: 4 },
      { label: "Proxy rules", icon: Network, screen: "proxy-rules", count: 3 },
      { label: "Capture", icon: Inbox, screen: "capture" },
      { label: "Mail", icon: Mail, screen: "mail" },
    ],
  },
  {
    label: "API",
    items: [
      { label: "Requests", icon: Globe, screen: "requests", count: 12 },
      { label: "Mocks", icon: GalleryVerticalEnd, screen: "mocks", count: 5 },
      { label: "Flows", icon: LayoutGrid, screen: "flows", count: 1 },
    ],
  },
  {
    label: "Workspace",
    items: [
      { label: "Environments", icon: Asterisk, screen: "environments", count: 2 },
      { label: "Vaults", icon: EyeOff, count: 1 },
      { label: "Config", icon: Settings2, screen: "workspace" },
      { label: "Audit log", icon: FileText },
    ],
  },
];

const settingsItem: NavItem = { label: "Settings", icon: Settings, screen: "settings" };

/** The files are `<name>-without-sidebar-<light|dark>.png`: the app's main area with its right-hand history panel. */
const shot = (name: string, theme: "light" | "dark") =>
  `/screenshots/mockup/${name}-without-sidebar-${theme}.png`;

const screenshots: Record<MockScreen, { name: string; alt: string }> = {
  services: { name: "services", alt: "The Services screen" },
  healthbar: { name: "healthbar", alt: "The Health bar screen" },
  mappings: { name: "mappings", alt: "The Mappings screen" },
  "proxy-rules": { name: "proxy-rules", alt: "The Proxy rules screen" },
  capture: { name: "capture", alt: "The Capture screen" },
  mail: { name: "mail", alt: "The Mail screen" },
  requests: { name: "requests", alt: "The Requests screen" },
  mocks: { name: "mocks", alt: "The Mocks screen" },
  flows: { name: "flows", alt: "The Flows screen" },
  environments: { name: "environments", alt: "The Environments screen" },
  workspace: { name: "config", alt: "The workspace Config screen" },
  settings: { name: "settings", alt: "The Settings screen" },
};

function MockButton({ children }: { children: string }) {
  return (
    <span className="inline-flex h-5 items-center rounded-md border border-border bg-background px-2 text-[11px] font-medium">
      {children}
    </span>
  );
}

export function AppMockup({
  screen: initial = "flows",
  className,
}: {
  screen?: MockScreen;
  className?: string;
}) {
  const [screen, setScreen] = useState<MockScreen>(initial);
  const current = screenshots[screen];

  const navButton = (item: NavItem) => {
    const active = item.screen === screen;
    const target = item.screen;
    return (
      <button
        key={item.label}
        type="button"
        tabIndex={target ? 0 : -1}
        aria-pressed={target ? active : undefined}
        onClick={target ? () => setScreen(target) : undefined}
        className={cn(
          "flex w-full items-center gap-2 rounded-md px-2 py-1 text-left",
          active
            ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
            : "text-sidebar-foreground",
          target ? "hover:bg-sidebar-accent" : "cursor-default",
        )}
      >
        <item.icon className="size-3.5 shrink-0" />
        <span className="flex-1 truncate">{item.label}</span>
        {item.count ? (
          <span className="text-[11px] text-muted-foreground">{item.count}</span>
        ) : null}
      </button>
    );
  };

  return (
    <div
      role="group"
      aria-label="Screenshots of the Bifurc desktop app. Use the sidebar to switch screens."
      className={cn(
        "@container app-shadow hidden overflow-hidden rounded-lg border border-border bg-background text-left text-xs text-foreground md:block",
        className,
      )}
    >
      {/* Title bar */}
      <div className="flex h-9 items-center gap-2 border-b border-border bg-titlebar pl-3">
        <span className="flex-1 font-semibold">Bifurc</span>
        <span className="hidden h-6 w-72 items-center gap-2 rounded-md border border-border bg-background px-2 text-muted-foreground @3xl:flex">
          <Search className="size-3.5" />
          <span className="flex-1 truncate">Search requests, mocks and environments…</span>
          <kbd className="font-mono text-[10px]">Ctrl P</kbd>
        </span>
        <span className="hidden h-6 items-center gap-1.5 rounded-md border border-border bg-background px-2 @3xl:flex">
          <SquareTerminal className="size-3.5" />
          Commands
          <kbd className="font-mono text-[10px] text-muted-foreground">Ctrl K</kbd>
        </span>
        <span className="flex flex-1 items-center justify-end">
          <span className="flex items-center gap-1 px-2">
            <Asterisk className="size-3.5" />
            Development
          </span>
          <span className="hidden items-center text-muted-foreground @lg:flex" aria-hidden>
            <Minus className="mx-3 size-3.5" />
            <Square className="mx-3 size-3" />
            <X className="mx-3 size-3.5" />
          </span>
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-48 shrink-0 flex-col border-r border-sidebar-border bg-sidebar @lg:flex">
          <div className="flex items-center gap-2 p-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <Building2 className="size-3.5" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate font-medium">Acme API</span>
              <span className="block text-[11px] text-muted-foreground">Workspace</span>
            </span>
            <ChevronsUpDown className="size-3.5 text-muted-foreground" />
          </div>
          <div className="min-h-0 flex-1 space-y-2 overflow-hidden px-2">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="px-2 py-1 text-[11px] text-muted-foreground">{group.label}</p>
                {group.items.map(navButton)}
              </div>
            ))}
          </div>
          <div className="border-t border-sidebar-border p-2">{navButton(settingsItem)}</div>
        </div>

        {/* Main: a screenshot of the app, including its breadcrumb and panels */}
        <div className="min-w-0 flex-1 bg-background">
          {/* The site is dark, so the dark screenshots match it. */}
          <picture>
            <img
              src={shot(current.name, "dark")}
              alt={current.alt}
              width={1344}
              height={935}
              className="block h-auto w-full select-none"
              draggable={false}
            />
          </picture>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex h-7 items-center justify-between gap-3 border-t border-border bg-titlebar px-2.5 text-[11px]">
        <div className="flex min-w-0 items-center gap-2">
          <Github className="size-3.5 shrink-0 text-muted-foreground" />
          <span>main</span>
          <span className="hidden truncate text-muted-foreground @2xl:inline">
            2 unpublished changes on this screen
          </span>
          <MockButton>Publish</MockButton>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-1 @2xl:flex">
            <CircleCheck className="size-3.5 text-success" />
            Forward proxy :8080 running
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <HardDrive className="size-3.5" />
            Engine {APP_VERSION}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FlowDiagram() {
  const box = { fill: "var(--surface-2)", stroke: "var(--border)" };
  const targets = [
    { y: 10, label: ":3000 api" },
    { y: 46, label: ":5173 app" },
    { y: 82, label: ":7000 auth" },
  ];
  return (
    <svg
      viewBox="0 0 600 120"
      className="h-auto w-full"
      role="img"
      aria-label="A request for api.localhost goes from the browser through Bifurc's reverse proxy to the local service on its port"
    >
      <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted-foreground)">
        <rect x="4" y="42" width="120" height="36" rx="6" {...box} />
        <text x="64" y="65" textAnchor="middle" fill="var(--foreground)">
          api.localhost
        </text>

        <rect x="238" y="30" width="124" height="60" rx="6" fill="var(--primary)" />
        <text x="300" y="56" textAnchor="middle" fill="var(--primary-foreground)" fontWeight="600">
          Bifurc
        </text>
        <text x="300" y="72" textAnchor="middle" fill="var(--primary-foreground)" opacity="0.7">
          rules · mocks · capture
        </text>

        {targets.map((target) => (
          <g key={target.label}>
            <rect x="476" y={target.y} width="120" height="30" rx="6" {...box} />
            <text x="536" y={target.y + 19} textAnchor="middle">
              {target.label}
            </text>
          </g>
        ))}
      </g>
      <g
        stroke="var(--muted-foreground)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="5 7"
        className="animate-flow"
      >
        <path d="M124 60 H238" />
        <path d="M362 60 C 410 60, 420 25, 476 25" />
        <path d="M362 60 H476" />
        <path d="M362 60 C 410 60, 420 97, 476 97" />
      </g>
    </svg>
  );
}
