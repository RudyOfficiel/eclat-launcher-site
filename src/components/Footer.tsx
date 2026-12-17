import { ExternalLink, Sparkles } from "lucide-react";
import { REPO_URL, useRelease } from "../lib/release";
import { GithubIcon } from "./icons";
import { LogoMark } from "./Logo";

const columns = [
  {
    title: "Explorer",
    links: [
      { label: "Fonctionnalités", href: "#fonctionnalites", external: false },
      { label: "Aperçu", href: "#apercu", external: false },
      { label: "Nouveautés", href: "#nouveautes", external: false },
      { label: "Télécharger", href: "#telecharger", external: false },
      { label: "FAQ", href: "#faq", external: false },
    ],
  },
  {
    title: "Projet",
    links: [
      { label: "Dépôt GitHub", href: REPO_URL, external: true },
      { label: "Releases", href: `${REPO_URL}/releases`, external: true },
      { label: "Signaler un bug", href: `${REPO_URL}/issues`, external: true },
      {
        label: "Contribuer",
        href: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
        external: true,
      },
    ],
  },
  {
    title: "Documents",
    links: [
      {
        label: "Confidentialité",
        href: `${REPO_URL}/blob/main/PRIVACY.md`,
        external: true,
      },
      {
        label: "Sécurité",
        href: `${REPO_URL}/blob/main/SECURITY.md`,
        external: true,
      },
      {
        label: "Licence MIT",
        href: `${REPO_URL}/blob/main/LICENSE`,
        external: true,
      },
      {
        label: "Architecture",
        href: `${REPO_URL}/blob/main/docs/ARCHITECTURE.md`,
        external: true,
      },
    ],
  },
];

export function Footer() {
  const release = useRelease();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-elevated/60">
      <div
        aria-hidden="true"
        className="eclat-glow pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[720px] max-w-full -translate-x-1/2 rounded-full"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <a
              href="#accueil"
              aria-label="Éclat Launcher — retour en haut de page"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <LogoMark className="h-8 w-8" />
              <span className="flex items-baseline gap-2">
                <span className="font-display text-base font-semibold tracking-[0.18em] text-text">
                  ÉCLAT
                </span>
                <span className="text-[10.5px] font-medium tracking-[0.22em] text-subtle">
                  LAUNCHER
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
              Le launcher Minecraft Java Edition moderne, français et open
              source. Version {release.version}, licence MIT.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dépôt GitHub d'Éclat Launcher"
                className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel text-muted transition-colors hover:border-line-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={`${REPO_URL}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-panel px-3.5 text-[12.5px] font-medium text-muted transition-colors hover:border-line-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Releases
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-subtle">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="rounded text-[13px] text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-panel/50 px-5 py-4">
          <p className="text-[11.5px] leading-relaxed text-subtle">
            Minecraft est une marque de Mojang Studios. Éclat Launcher est un
            projet indépendant, non approuvé ni associé à Mojang Studios ou
            Microsoft.{" "}
            <span className="font-medium uppercase tracking-wide text-muted">
              Not an official Minecraft product. Not approved by or associated
              with Mojang or Microsoft.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Éclat Launcher · Créé par{" "}
            <span className="font-medium text-muted">Rudy</span> · Licence MIT
          </p>
          <p className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
            Fait avec soin, sans télémétrie.
          </p>
        </div>
      </div>
    </footer>
  );
}
