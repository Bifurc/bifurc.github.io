import { useEffect, useState } from "react";
import { LEGACY_DOWNLOADS, RELEASES_REPO } from "@/lib/site";

export type ReleaseAsset = { name: string; url: string };

export type ReleaseStats = {
  /** Tag of the newest published, non-prerelease release. */
  tag: string | null;
  /** Downloads of every installer across every release, plus those of the old releases repository. */
  totalDownloads: number | null;
  assets: ReleaseAsset[];
};

export type ApiRelease = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: { name: string; browser_download_url: string; download_count: number }[];
};

const EMPTY: ReleaseStats = { tag: null, totalDownloads: null, assets: [] };
const CACHE_KEY = "bifurc:release-stats";
const CACHE_MS = 10 * 60 * 1000;

/** What is not an installer: checksums, the unsigned Store upload, and the manifest older releases carried. */
const NOT_A_DOWNLOAD = /^(SHA256SUMS.*|.*UNSIGNED.*|stable\.json)$/;

/** Downloads of every published release's installers. */
export function countDownloads(releases: ApiRelease[]): number {
  return releases
    .filter((release) => !release.draft)
    .reduce(
      (sum, release) =>
        sum +
        release.assets
          .filter((asset) => !NOT_A_DOWNLOAD.test(asset.name))
          .reduce((n, asset) => n + asset.download_count, 0),
      0,
    );
}

function summarize(releases: ApiRelease[]): ReleaseStats {
  const published = releases.filter((release) => !release.draft);
  const latest = published.find((release) => !release.prerelease) ?? published[0];
  return {
    tag: latest?.tag_name ?? null,
    totalDownloads: LEGACY_DOWNLOADS + countDownloads(releases),
    assets: (latest?.assets ?? []).map((asset) => ({
      name: asset.name,
      url: asset.browser_download_url,
    })),
  };
}

function readCache(): ReleaseStats | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, stats } = JSON.parse(raw) as { at: number; stats: ReleaseStats };
    return Date.now() - at < CACHE_MS ? stats : null;
  } catch {
    return null;
  }
}

function writeCache(stats: ReleaseStats) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), stats }));
  } catch {
    // Storage can be unavailable; the numbers just refetch.
  }
}

/**
 * The public releases repo's latest tag, its asset links, and the all-time download count, read from
 * the GitHub API in the browser (so the numbers stay live without a rebuild). Until it answers, or if
 * it fails, everything is empty and callers fall back to the releases page.
 */
export function useReleaseStats(): ReleaseStats {
  const [stats, setStats] = useState<ReleaseStats>(EMPTY);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setStats(cached);
      return;
    }

    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases?per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) =>
        response.ok ? (response.json() as Promise<ApiRelease[]>) : Promise.reject(),
      )
      .then((releases) => {
        const next = summarize(releases);
        writeCache(next);
        setStats(next);
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return stats;
}

export function formatCount(count: number): string {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(
    count,
  );
}
