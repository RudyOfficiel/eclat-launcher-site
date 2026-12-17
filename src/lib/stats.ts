/**
 * Statistiques privées du launcher, lues directement sur l'API GitHub avec le
 * jeton du propriétaire. Aucun serveur ni secret dans le site : le jeton reste
 * dans le navigateur et n'est envoyé qu'à api.github.com.
 */

export const OWNER = "RudyOfficiel";
export const LAUNCHER_REPO = "eclat-launcher";
export const LAUNCHER_REPO_URL = `https://github.com/${OWNER}/${LAUNCHER_REPO}`;
export const TOKEN_CREATE_URL =
  "https://github.com/settings/personal-access-tokens/new";
export const TOKEN_MANAGE_URL =
  "https://github.com/settings/personal-access-tokens";
export const TOKEN_CLASSIC_URL =
  "https://github.com/settings/tokens/new?scopes=public_repo&description=Statistiques%20%C3%89clat%20Launcher";

const API_URL = "https://api.github.com";
const STORAGE_KEY = "eclat-stats-token";
const RELEASES_PER_PAGE = 100;
const MAX_RELEASE_PAGES = 10;
const REQUEST_TIMEOUT_MS = 15_000;

export interface StatsRelease {
  tag: string;
  publishedAt: string;
  prerelease: boolean;
  url: string;
  /** Somme des téléchargements des fichiers `.exe` de la release. */
  installerDownloads: number;
  /** Téléchargements de `latest.json` : demandes de mise à jour. */
  updateChecks: number;
  hasInstaller: boolean;
}

export interface TrafficDay {
  day: string;
  views: number;
  uniques: number;
}

export interface TrafficSummary {
  views: number;
  uniques: number;
  days: TrafficDay[];
}

export interface TrafficReferrer {
  source: string;
  views: number;
  uniques: number;
}

export type TrafficResult =
  | { available: true; views: TrafficSummary; referrers: TrafficReferrer[] }
  | { available: false; reason: "forbidden" | "rate-limit" | "error" };

export interface StatsTotals {
  installerDownloads: number;
  updateChecks: number;
  releaseCount: number;
}

export interface StatsData {
  viewer: { login: string };
  repo: { stars: number; forks: number };
  releases: StatsRelease[];
  latest: StatsRelease | null;
  totals: StatsTotals;
  traffic: TrafficResult;
  fetchedAt: string;
}

export type GitHubErrorKind =
  | "auth"
  | "forbidden"
  | "rate-limit"
  | "not-found"
  | "network"
  | "timeout"
  | "http";

export class GitHubError extends Error {
  readonly kind: GitHubErrorKind;
  readonly status: number;

  constructor(kind: GitHubErrorKind, message: string, status = 0) {
    super(message);
    this.name = "GitHubError";
    this.kind = kind;
    this.status = status;
  }
}

export class NotOwnerError extends Error {
  constructor(login: string) {
    super(
      `Ce tableau de bord est réservé au compte GitHub ${OWNER}. Le jeton fourni appartient au compte ${login}.`,
    );
    this.name = "NotOwnerError";
  }
}

export function errorMessage(error: unknown): string {
  if (error instanceof NotOwnerError || error instanceof GitHubError) {
    return error.message;
  }
  return "Une erreur inattendue est survenue. Réessaie dans un instant.";
}

/** Seuls un jeton invalide ou un autre compte renvoient vers la connexion. */
export function isAuthError(error: unknown): boolean {
  return (
    error instanceof NotOwnerError ||
    (error instanceof GitHubError && error.kind === "auth")
  );
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : 0;
}

const parisTime = { timeZone: "Europe/Paris" } as const;

const resetTimeFormatter = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  ...parisTime,
});

async function githubGet(
  path: string,
  token: string,
  signal?: AbortSignal,
): Promise<unknown> {
  const controller = new AbortController();
  const timer = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );
  const abortFromCaller = () => controller.abort();
  if (signal?.aborted) {
    controller.abort();
  } else {
    signal?.addEventListener("abort", abortFromCaller, { once: true });
  }

  const abortedByCaller = () => signal?.aborted === true;
  const timeoutError = () =>
    new GitHubError(
      "timeout",
      "GitHub met trop de temps à répondre. Réessaie dans un instant.",
    );

  try {
    let response: Response;
    try {
      response = await fetch(`${API_URL}${path}`, {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${token}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
        cache: "no-store",
        signal: controller.signal,
      });
    } catch (error) {
      if (abortedByCaller()) throw error;
      if (controller.signal.aborted) throw timeoutError();
      throw new GitHubError(
        "network",
        "Impossible de joindre GitHub. Vérifie ta connexion Internet puis réessaie.",
      );
    }

    if (!response.ok) {
      if (response.status === 401) {
        throw new GitHubError(
          "auth",
          "Jeton GitHub invalide ou expiré. Vérifie-le ou crée-en un nouveau.",
          401,
        );
      }
      if (response.status === 403 || response.status === 429) {
        const remaining = response.headers.get("x-ratelimit-remaining");
        const retryAfter = Number(response.headers.get("retry-after"));
        if (remaining === "0") {
          const reset = Number(response.headers.get("x-ratelimit-reset"));
          const when =
            Number.isFinite(reset) && reset > 0
              ? resetTimeFormatter.format(new Date(reset * 1000))
              : "";
          throw new GitHubError(
            "rate-limit",
            when
              ? `La limite de l'API GitHub est atteinte. Réessaie à ${when} (heure de Paris).`
              : "La limite de l'API GitHub est atteinte. Réessaie plus tard.",
            response.status,
          );
        }
        if (Number.isFinite(retryAfter) && retryAfter > 0) {
          const minutes = Math.max(1, Math.ceil(retryAfter / 60));
          throw new GitHubError(
            "rate-limit",
            `La limite de l'API GitHub est atteinte. Réessaie dans ${minutes} minute${minutes > 1 ? "s" : ""}.`,
            response.status,
          );
        }
      }
      if (response.status === 403) {
        throw new GitHubError(
          "forbidden",
          "GitHub refuse l'accès à ces données. Vérifie les permissions du jeton.",
          403,
        );
      }
      if (response.status === 404) {
        throw new GitHubError(
          "not-found",
          "Données introuvables sur GitHub. Vérifie que le dépôt et le jeton existent toujours.",
          404,
        );
      }
      throw new GitHubError(
        "http",
        `GitHub a répondu avec une erreur (${response.status}). Réessaie dans un instant.`,
        response.status,
      );
    }

    try {
      return await response.json();
    } catch (error) {
      if (abortedByCaller()) throw error;
      if (controller.signal.aborted) throw timeoutError();
      throw new GitHubError(
        "http",
        "Réponse illisible de GitHub. Réessaie dans un instant.",
      );
    }
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener("abort", abortFromCaller);
  }
}

/** N'accepte qu'une adresse https://github.com pour le lien d'une release. */
function safeReleaseUrl(value: unknown, tag: string): string {
  const fallback = `${LAUNCHER_REPO_URL}/releases/tag/${encodeURIComponent(tag)}`;
  const raw = asString(value);
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    if (url.protocol === "https:" && url.hostname === "github.com") {
      return url.toString();
    }
  } catch {
    // URL invalide : on garde l'adresse construite.
  }
  return fallback;
}

/** Transforme la réponse « releases » de GitHub en versions exploitables. */
function parseReleases(data: unknown): StatsRelease[] {
  if (!Array.isArray(data)) return [];
  const parsed: { release: StatsRelease; time: number; order: number }[] = [];

  data.forEach((raw, order) => {
    const record = asRecord(raw);
    if (!record || record.draft === true) return;
    const tag = asString(record.tag_name)?.trim() ?? "";
    if (!tag.replace(/^v/i, "")) return;
    const publishedAtRaw =
      asString(record.published_at) ?? asString(record.created_at) ?? "";
    const time = Date.parse(publishedAtRaw);
    if (!Number.isFinite(time)) return;

    const assets = Array.isArray(record.assets) ? record.assets : [];
    let installerDownloads = 0;
    let updateChecks = 0;
    let hasInstaller = false;
    for (const rawAsset of assets) {
      const asset = asRecord(rawAsset);
      if (!asset) continue;
      const name = asString(asset.name)?.toLowerCase() ?? "";
      const downloads = asCount(asset.download_count);
      if (name.endsWith(".exe")) {
        hasInstaller = true;
        installerDownloads += downloads;
      } else if (name === "latest.json") {
        updateChecks += downloads;
      }
    }

    parsed.push({
      release: {
        tag,
        publishedAt: new Date(time).toISOString(),
        prerelease: record.prerelease === true,
        url: safeReleaseUrl(record.html_url, tag),
        installerDownloads,
        updateChecks,
        hasInstaller,
      },
      time,
      order,
    });
  });

  parsed.sort((a, b) => b.time - a.time || a.order - b.order);
  return parsed.map((item) => item.release);
}

function summarizeReleases(releases: StatsRelease[]): {
  latest: StatsRelease | null;
  totals: StatsTotals;
} {
  let installerDownloads = 0;
  let updateChecks = 0;
  for (const release of releases) {
    installerDownloads += release.installerDownloads;
    updateChecks += release.updateChecks;
  }
  return {
    // L'auto-updater lit releases/latest, qui ignore les préversions : la
    // dernière version suivie est donc la dernière version stable publiée.
    latest:
      releases.find((release) => !release.prerelease && release.hasInstaller) ??
      releases[0] ??
      null,
    totals: {
      installerDownloads,
      updateChecks,
      releaseCount: releases.length,
    },
  };
}

function parseTrafficSummary(data: unknown): TrafficSummary | null {
  const record = asRecord(data);
  if (!record) return null;
  const rawDays = Array.isArray(record.views) ? record.views : [];
  const days: TrafficDay[] = [];
  for (const rawDay of rawDays) {
    const day = asRecord(rawDay);
    if (!day) continue;
    const timestamp = asString(day.timestamp);
    if (!timestamp) continue;
    days.push({
      day: timestamp,
      views: asCount(day.count),
      uniques: asCount(day.uniques),
    });
  }
  return {
    views: asCount(record.count),
    uniques: asCount(record.uniques),
    days,
  };
}

function parseReferrers(data: unknown): TrafficReferrer[] {
  if (!Array.isArray(data)) return [];
  const referrers: TrafficReferrer[] = [];
  for (const raw of data) {
    const record = asRecord(raw);
    if (!record) continue;
    const source = asString(record.referrer)?.trim();
    if (!source) continue;
    referrers.push({
      source,
      views: asCount(record.count),
      uniques: asCount(record.uniques),
    });
  }
  return referrers;
}

async function fetchAllReleases(
  token: string,
  signal?: AbortSignal,
): Promise<unknown[]> {
  const all: unknown[] = [];
  for (let page = 1; page <= MAX_RELEASE_PAGES; page += 1) {
    const data = await githubGet(
      `/repos/${OWNER}/${LAUNCHER_REPO}/releases?per_page=${RELEASES_PER_PAGE}&page=${page}`,
      token,
      signal,
    );
    if (!Array.isArray(data)) break;
    all.push(...data);
    if (data.length < RELEASES_PER_PAGE) break;
  }
  return all;
}

async function fetchTraffic(
  token: string,
  signal?: AbortSignal,
): Promise<TrafficResult> {
  try {
    const [viewsRaw, referrersRaw] = await Promise.all([
      githubGet(
        `/repos/${OWNER}/${LAUNCHER_REPO}/traffic/views?per=day`,
        token,
        signal,
      ),
      githubGet(
        `/repos/${OWNER}/${LAUNCHER_REPO}/traffic/popular/referrers`,
        token,
        signal,
      ),
    ]);
    const views = parseTrafficSummary(viewsRaw);
    if (!views) return { available: false, reason: "error" };
    return {
      available: true,
      views,
      referrers: parseReferrers(referrersRaw),
    };
  } catch (error) {
    if (signal?.aborted) throw error;
    if (error instanceof GitHubError) {
      if (error.kind === "auth") throw error;
      if (error.kind === "rate-limit") {
        return { available: false, reason: "rate-limit" };
      }
      if (error.status === 403 || error.status === 404) {
        return { available: false, reason: "forbidden" };
      }
    }
    return { available: false, reason: "error" };
  }
}

export async function loadStats(
  token: string,
  signal?: AbortSignal,
): Promise<StatsData> {
  const userRecord = asRecord(await githubGet("/user", token, signal));
  const login = asString(userRecord?.login) ?? "";
  if (!login) {
    throw new GitHubError(
      "auth",
      "Jeton GitHub invalide ou expiré. Vérifie-le ou crée-en un nouveau.",
      401,
    );
  }
  if (login.toLowerCase() !== OWNER.toLowerCase()) {
    throw new NotOwnerError(login);
  }

  const [rawReleases, rawRepo, traffic] = await Promise.all([
    fetchAllReleases(token, signal),
    githubGet(`/repos/${OWNER}/${LAUNCHER_REPO}`, token, signal),
    fetchTraffic(token, signal),
  ]);

  const releases = parseReleases(rawReleases);
  const { latest, totals } = summarizeReleases(releases);
  const repo = asRecord(rawRepo);
  return {
    viewer: { login },
    repo: {
      stars: asCount(repo?.stargazers_count),
      forks: asCount(repo?.forks_count),
    },
    releases,
    latest,
    totals,
    traffic,
    fetchedAt: new Date().toISOString(),
  };
}

export function readStoredToken(): {
  token: string;
  remembered: boolean;
} | null {
  try {
    const remembered = window.localStorage.getItem(STORAGE_KEY);
    if (remembered) return { token: remembered, remembered: true };
    const session = window.sessionStorage.getItem(STORAGE_KEY);
    if (session) return { token: session, remembered: false };
  } catch {
    // Stockage indisponible (navigation privée stricte) : rien n'est gardé.
  }
  return null;
}

export function storeToken(token: string, remember: boolean): void {
  try {
    if (remember) {
      window.localStorage.setItem(STORAGE_KEY, token);
      window.sessionStorage.removeItem(STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, token);
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Le jeton reste en mémoire pour la page ouverte.
  }
}

export function clearStoredToken(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Rien à nettoyer.
  }
}

const countFormatter = new Intl.NumberFormat("fr-FR");

export function formatCount(value: number): string {
  return countFormatter.format(
    Number.isFinite(value) && value > 0 ? Math.floor(value) : 0,
  );
}

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  ...parisTime,
});

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date);
}

const dayMonthFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  ...parisTime,
});

export function formatDayMonth(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dayMonthFormatter.format(date);
}

const dateTimeFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  ...parisTime,
});

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dateTimeFormatter.format(date);
}

export function sharePercent(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.min(100, Math.max(0, (part / total) * 100));
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return "0 %";
  const rounded = Math.round(value * 10) / 10;
  return `${rounded.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} %`;
}

export function plural(
  count: number,
  singular: string,
  pluralForm = `${singular}s`,
): string {
  return `${formatCount(count)} ${count > 1 ? pluralForm : singular}`;
}
