import {
  Check,
  CircleAlert,
  Download as DownloadIcon,
  ExternalLink,
  HardDrive,
  LoaderCircle,
  Monitor,
} from "lucide-react";
import type { ReactNode } from "react";
import { asset } from "../lib/asset";
import { cn } from "../lib/cn";
import { RELEASES_URL, REPO_URL, useLatestDownload } from "../lib/release";
import { ButtonLink, cardStyles } from "./ui";
import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Télécharge l'installeur",
    text: "Le fichier vient des Releases GitHub officielles du dépôt. Il ne pèse que quelques mégaoctets.",
  },
  {
    title: "Lance l'installeur",
    text: "Il s'installe pour ton compte, sans droits administrateur, avec des pages en français.",
  },
  {
    title: "Choisis ta version et clique sur JOUER",
    text: "Éclat lance le jeu. S'il manque la version ou le loader, il propose de l'installer d'abord, avec vérification de chaque fichier.",
  },
];

function InfoCard({
  icon,
  title,
  children,
  tone = "default",
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  tone?: "default" | "warning";
}) {
  return (
    <div className={cn(cardStyles, "h-full p-6")}>
      <div className="flex items-center gap-3">
        <span
          className={
            tone === "warning"
              ? "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-warning/25 bg-warning/10 text-warning"
              : "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent"
          }
        >
          {icon}
        </span>
        <h3 className="font-display text-[15px] font-semibold tracking-tight text-text">
          {title}
        </h3>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function Download() {
  const { release, href, onClick, pending } = useLatestDownload();

  const requirements = [
    "Windows 10 (version 1803 ou plus récente) ou Windows 11, 64 bits",
    "Microsoft Edge WebView2 (présent par défaut sur Windows 11 et Windows 10 récent)",
    "Le Java requis par la version, téléchargé automatiquement au premier lancement si besoin, ou un Java déjà installé sur ton PC",
    "Une connexion Internet pour les téléchargements",
    "L'espace disque de Minecraft, de Java et de tes mods, en plus de l'installeur",
  ];

  return (
    <section id="telecharger" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] border border-line-strong shadow-[var(--shadow-panel)]">
            <img
              src={asset("backgrounds/hero.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="hero-backdrop absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-br from-bg via-bg/90 to-bg/55"
            />

            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:p-12">
              <div>
                <p className="kicker">Télécharger</p>
                <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                  Prêt à commencer un nouveau monde ?
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                  Télécharge l'installeur officiel depuis les Releases GitHub.
                  Gratuit, open source, sans compte et sans télémétrie.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <ButtonLink
                    href={href}
                    onClick={onClick}
                    aria-busy={pending}
                    variant="primary"
                    size="lg"
                    className="w-full whitespace-nowrap sm:w-auto"
                  >
                    {pending ? (
                      <LoaderCircle
                        className="h-[18px] w-[18px] animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <DownloadIcon
                        className="h-[18px] w-[18px]"
                        aria-hidden="true"
                      />
                    )}
                    {pending ? "Vérification de la version…" : "Télécharger pour Windows"}
                  </ButtonLink>
                  <ButtonLink
                    href={RELEASES_URL}
                    variant="secondary"
                    size="lg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full whitespace-nowrap sm:w-auto"
                  >
                    Toutes les versions
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-subtle">
                  Dernière version publiée :{" "}
                  <span className="font-medium text-muted">
                    v{release.version}
                  </span>{" "}
                  · {release.sizeLabel} · Windows 10 / 11 (64 bits)
                  <br />
                  Fichier :{" "}
                  <span className="font-mono text-[11.5px] text-muted">
                    {release.fileName}
                  </span>
                </p>
              </div>

              <ol className="space-y-3">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-line bg-bg/70 p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent-soft font-display text-[12px] font-semibold text-accent">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-text">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <InfoCard
              icon={<Monitor className="h-[18px] w-[18px]" aria-hidden="true" />}
              title="Configuration requise"
            >
              <ul className="space-y-2.5">
                {requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </Reveal>

          <Reveal delay={80}>
            <InfoCard
              tone="warning"
              icon={
                <CircleAlert
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                />
              }
              title="Windows peut afficher « Éditeur inconnu »"
            >
              <p className="text-[13px] leading-relaxed text-muted">
                L'installeur n'a pas de certificat de signature Windows
                (Authenticode). Clique sur « Informations complémentaires »
                puis « Exécuter quand même », uniquement si tu as téléchargé le
                fichier depuis ce dépôt.
              </p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                Les mises à jour automatiques sont signées séparément
                (minisign) et vérifiées avant leur installation.
              </p>
              <a
                href={`${REPO_URL}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Voir la page des versions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-bg/35 px-3.5 py-3">
                <HardDrive
                  className="mt-0.5 h-4 w-4 shrink-0 text-subtle"
                  aria-hidden="true"
                />
                <p className="text-[12px] leading-relaxed text-subtle">
                  Tes données restent dans{" "}
                  <span className="font-mono text-[11.5px] text-muted">
                    %APPDATA%\EclatLauncher
                  </span>
                  . Le désinstalleur peut aussi les supprimer si tu coches la
                  case prévue.
                </p>
              </div>
            </InfoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
