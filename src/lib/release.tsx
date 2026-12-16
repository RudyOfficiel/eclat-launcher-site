import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface ReleaseInfo {
  version: string;
  fileName: string;
  downloadUrl: string;
  sizeLabel: string;
}

export const REPO_URL = "https://github.com/RudyOfficiel/eclat-launcher";
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;

/**
 * Dernière version publiée connue au moment de la rédaction du site. Le site
 * lit ensuite la dernière Release GitHub pour rester à jour tout seul.
 */
const FALLBACK_RELEASE: ReleaseInfo = {
  version: "0.5.0",
  fileName: "Eclat.Launcher_0.5.0_x64-setup.exe",
  downloadUrl:
    "https://github.com/RudyOfficiel/eclat-launcher/releases/download/v0.5.0/Eclat.Launcher_0.5.0_x64-setup.exe",
  sizeLabel: "6,3 Mo",
};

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
  assets?: unknown;
}

const ReleaseContext = createContext<ReleaseInfo>(FALLBACK_RELEASE);

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);

    fetch(
      "https://api.github.com/repos/RudyOfficiel/eclat-launcher/releases/latest",
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (cancelled || !data || typeof data !== "object") return;
        const record = data as GithubRelease;
        const tag = typeof record.tag_name === "string" ? record.tag_name : "";
        const version = tag.replace(/^v/i, "");
        if (!version) return;

        const assets: GithubAsset[] = Array.isArray(record.assets)
          ? (record.assets as GithubAsset[])
          : [];
        const installer = assets.find(
          (asset) =>
            typeof asset.name === "string" &&
            /\.exe$/i.test(asset.name) &&
            typeof asset.browser_download_url === "string",
        );
        if (
          !installer ||
          typeof installer.name !== "string" ||
          typeof installer.browser_download_url !== "string"
        ) {
          return;
        }

        setRelease({
          version,
          fileName: installer.name,
          downloadUrl: installer.browser_download_url,
          sizeLabel:
            typeof installer.size === "number"
              ? formatSize(installer.size)
              : FALLBACK_RELEASE.sizeLabel,
        });
      })
      .catch(() => {
        // Hors ligne ou limite d'API atteinte : la version de repli reste affichée.
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <ReleaseContext.Provider value={release}>
      {children}
    </ReleaseContext.Provider>
  );
}

export function useRelease(): ReleaseInfo {
  return useContext(ReleaseContext);
}
