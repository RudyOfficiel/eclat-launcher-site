import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

interface ReleaseInfo {
  version: string;
  fileName: string;
  downloadUrl: string;
  sizeLabel: string;
}

export interface ReleaseNotes {
  version: string;
  publishedAt: string;
  url: string;
  notes: string;
}

export type RecentStatus = "loading" | "ready" | "error";

export const REPO_URL = "https://github.com/RudyOfficiel/eclat-launcher";
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;

/**
 * Dernière release publiée connue au moment de la rédaction du site. Le site
 * lit ensuite la liste des Releases GitHub pour rester à jour tout seul.
 */
const FALLBACK_RELEASE: ReleaseInfo = {
  version: "0.8.2",
  fileName: "Eclat.Launcher_0.8.2_x64-setup.exe",
  downloadUrl:
    "https://github.com/RudyOfficiel/eclat-launcher/releases/download/v0.8.2/Eclat.Launcher_0.8.2_x64-setup.exe",
  sizeLabel: "6,5 Mo",
};

const RELEASES_API =
  "https://api.github.com/repos/RudyOfficiel/eclat-launcher/releases?per_page=10";
const RECENT_LIMIT = 3;

function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return FALLBACK_RELEASE.sizeLabel;
  return `${(bytes / (1024 * 1024)).toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} Mo`;
}

interface GithubAsset {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
}

interface GithubRelease {
  tag_name?: unknown;
  draft?: unknown;
  published_at?: unknown;
  created_at?: unknown;
  assets?: unknown;
  body?: unknown;
  html_url?: unknown;
}

function pickInstaller(assets: GithubAsset[]) {
  const installers = assets.filter(
    (
      asset,
    ): asset is {
      name: string;
      browser_download_url: string;
      size?: unknown;
    } =>
      typeof asset.name === "string" &&
      /\.exe$/i.test(asset.name) &&
      typeof asset.browser_download_url === "string",
  );
  const installer =
    installers.find((asset) => /setup\.exe$/i.test(asset.name)) ??
    installers[0];
  if (!installer) return null;
  return {
    name: installer.name,
    url: installer.browser_download_url,
    size: typeof installer.size === "number" ? installer.size : undefined,
  };
}

interface ReleaseCandidate {
  record: GithubRelease;
  time: number;
}

/**
 * Releases publiées (brouillons exclus, préversions publiées incluses), de la
 * plus récente à la plus ancienne.
 */
function getReleaseCandidates(data: unknown): ReleaseCandidate[] {
  const records: GithubRelease[] = Array.isArray(data)
    ? (data as GithubRelease[])
    : data && typeof data === "object"
      ? [data as GithubRelease]
      : [];

  return records
    .filter((record) => record.draft !== true)
    .map((record) => {
      const raw =
        typeof record.published_at === "string"
          ? record.published_at
          : typeof record.created_at === "string"
            ? record.created_at
            : "";
      return { record, time: Date.parse(raw) };
    })
    .filter((candidate) => Number.isFinite(candidate.time))
    .sort((a, b) => b.time - a.time);
}

function parseLatestRelease(
  candidates: ReleaseCandidate[],
): ReleaseInfo | null {
  for (const { record } of candidates) {
    const tag = typeof record.tag_name === "string" ? record.tag_name : "";
    const version = tag.replace(/^v/i, "");
    if (!version) continue;
    const assets = Array.isArray(record.assets)
      ? (record.assets as GithubAsset[])
      : [];
    const installer = pickInstaller(assets);
    if (!installer) continue;
    return {
      version,
      fileName: installer.name,
      downloadUrl: installer.url,
      sizeLabel:
        installer.size !== undefined
          ? formatSize(installer.size)
          : FALLBACK_RELEASE.sizeLabel,
    };
  }
  return null;
}

/**
 * Les notes d'une release reprennent parfois celles des versions précédentes.
 * On garde les sections de la version publiée et on s'arrête au prochain titre
 * de niveau 2 qui annonce une autre version.
 */
function extractOwnNotes(body: string, version: string): string {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((line) => /^##\s+/.test(line));
  if (start === -1) return body.trim();
  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    const heading = /^##\s+(.*)$/.exec(lines[index]);
    if (!heading) continue;
    const otherVersion = /\bv?(\d+\.\d+(?:\.\d+)?)\b/i.exec(heading[1])?.[1];
    if (otherVersion && otherVersion !== version) {
      end = index;
      break;
    }
  }
  return lines.slice(start, end).join("\n").trim();
}

function parseRecentReleases(
  candidates: ReleaseCandidate[],
): ReleaseNotes[] {
  const notes: ReleaseNotes[] = [];
  for (const { record, time } of candidates) {
    const tag = typeof record.tag_name === "string" ? record.tag_name : "";
    const version = tag.replace(/^v/i, "");
    if (!version) continue;
    const body = typeof record.body === "string" ? record.body : "";
    const ownNotes = extractOwnNotes(body, version);
    if (!ownNotes) continue;
    notes.push({
      version,
      publishedAt:
        typeof record.published_at === "string"
          ? record.published_at
          : new Date(time).toISOString(),
      url:
        typeof record.html_url === "string"
          ? record.html_url
          : `${REPO_URL}/releases/tag/${tag}`,
      notes: ownNotes,
    });
    if (notes.length >= RECENT_LIMIT) break;
  }
  return notes;
}

interface ReleaseContextValue {
  release: ReleaseInfo;
  resolved: boolean;
  resolveLatest: () => Promise<ReleaseInfo>;
  recentReleases: ReleaseNotes[];
  recentStatus: RecentStatus;
}

const ReleaseContext = createContext<ReleaseContextValue>({
  release: FALLBACK_RELEASE,
  resolved: false,
  resolveLatest: () => Promise.resolve(FALLBACK_RELEASE),
  recentReleases: [],
  recentStatus: "loading",
});

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  const [resolved, setResolved] = useState(false);
  const [recentReleases, setRecentReleases] = useState<ReleaseNotes[]>([]);
  const [recentStatus, setRecentStatus] = useState<RecentStatus>("loading");
  const releaseRef = useRef<ReleaseInfo>(FALLBACK_RELEASE);
  const resolvedRef = useRef(false);
  const pendingRef = useRef<Promise<ReleaseInfo> | null>(null);

  const resolveLatest = useCallback((): Promise<ReleaseInfo> => {
    if (resolvedRef.current) return Promise.resolve(releaseRef.current);
    if (pendingRef.current) return pendingRef.current;

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    const request = fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        const candidates = getReleaseCandidates(data);
        const recent = parseRecentReleases(candidates);
        if (recent.length > 0) {
          setRecentReleases(recent);
          setRecentStatus("ready");
        } else {
          setRecentStatus((current) =>
            current === "ready" ? current : "error",
          );
        }

        const latest = parseLatestRelease(candidates);
        if (latest) {
          releaseRef.current = latest;
          resolvedRef.current = true;
          setRelease(latest);
          setResolved(true);
          return latest;
        }
        return releaseRef.current;
      })
      .catch(() => {
        setRecentStatus((current) =>
          current === "ready" ? current : "error",
        );
        return releaseRef.current;
      })
      .finally(() => {
        window.clearTimeout(timer);
        pendingRef.current = null;
      });

    pendingRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    void resolveLatest();
  }, [resolveLatest]);

  const value = useMemo(
    () => ({
      release,
      resolved,
      resolveLatest,
      recentReleases,
      recentStatus,
    }),
    [release, resolved, resolveLatest, recentReleases, recentStatus],
  );

  return (
    <ReleaseContext.Provider value={value}>
      {children}
    </ReleaseContext.Provider>
  );
}

export function useRelease(): ReleaseInfo {
  return useContext(ReleaseContext).release;
}

export function useRecentReleases(): {
  releases: ReleaseNotes[];
  status: RecentStatus;
} {
  const { recentReleases, recentStatus } = useContext(ReleaseContext);
  return { releases: recentReleases, status: recentStatus };
}

/**
 * Lien du bouton de téléchargement. Tant que la dernière release n'est pas
 * confirmée, le clic attend la réponse de GitHub puis ouvre le fichier le plus
 * récent au lieu de partir sur l'ancienne version de secours.
 */
export function useLatestDownload() {
  const { release, resolved, resolveLatest } = useContext(ReleaseContext);
  const [pending, setPending] = useState(false);

  const onClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (resolved || pending) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      setPending(true);
      void resolveLatest()
        .then((latest) => {
          window.location.assign(latest.downloadUrl);
        })
        .finally(() => setPending(false));
    },
    [pending, resolved, resolveLatest],
  );

  return { release, href: release.downloadUrl, onClick, pending };
}
