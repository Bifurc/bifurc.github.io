import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";

type DownloadCtaProps = {
  className?: string;
  primaryClassName?: string;
  centered?: boolean;
  label?: string;
};

/**
 * The single call to action used across the marketing site.
 *
 * It deliberately does not start a download: /download is the one place that
 * lists every install channel (Microsoft Store, browser extension), so this
 * just routes people there.
 */
export function DownloadCta({
  className,
  primaryClassName,
  centered = false,
  label = "Download Bifurc",
}: DownloadCtaProps) {
  return (
    <div className={cn("flex flex-col gap-3", centered && "items-center", className)}>
      <div className={cn("flex flex-col gap-3 sm:flex-row", centered && "justify-center")}>
        <Link
          to="/download"
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            primaryClassName,
          )}
        >
          <Download className="size-4" />
          {label}
        </Link>
      </div>
    </div>
  );
}
