import {
  Boxes,
  CircleAlert,
  Cpu,
  ExternalLink,
  Languages,
  LockKeyhole,
  RefreshCw,
  Rocket,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { REPO_URL, useRelease } from "../lib/release";
import { ButtonLink, cardStyles } from "./ui";
import { Reveal } from "./Reveal";

interface Limit {
  icon: LucideIcon;
  title: string;
  badge: string;
  tone: "warning" | "outline";
  text: string;
}

const limits: Limit[] = [
  {
    icon: LockKeyhole,
    title: "Connexion Microsoft",
    badge: "Pas encore disponible",
    tone: "warning",
    text: "L'inscription Azure et l'accord Mojang sont nécessaires. En attendant, le mode local utilise un pseudo hors ligne et les serveurs qui exigent une authentification Mojang refusent la connexion.",
  },
  {
    icon: Rocket,
    title: "Lancement réel de Minecraft sous Windows",
    badge: "Pas encore observé",
    tone: "warning",
    text: "Aucun lancement réel de Minecraft dans l'application Windows n'a encore été observé, pour aucun des cinq moteurs. Les installateurs Forge et NeoForge ont été exécutés avec succès sous Linux, sans lancer le jeu.",
  },
  {
    icon: RefreshCw,
    title: "Installeur et mises à jour sous Windows",
    badge: "À confirmer",
    tone: "outline",
    text: "L'installation et les mises à jour réelles restent à confirmer sur un PC Windows : installation, passage d'une version à la suivante et redémarrage.",
  },
  {
    icon: Boxes,
    title: "Modpacks et shaders",
    badge: "Limites connues",
    tone: "outline",
    text: "Un seul modpack est suivi par version ; les fichiers que tu modifies sont conservés si tu supprimes le modpack. Les shaders s'installent depuis Modrinth, mais il faut Iris ou OptiFine pour les utiliser en jeu.",
  },
  {
    icon: Languages,
    title: "Interface en anglais",
    badge: "Français uniquement",
    tone: "outline",
    text: "L'interface et l'installeur sont en français pour l'instant, sans autre langue disponible.",
  },
  {
    icon: CircleAlert,
    title: "Signature Windows de l'installeur",
    badge: "Avertissement possible",
    tone: "warning",
    text: "Sans certificat Authenticode, SmartScreen peut afficher « Éditeur inconnu ». Les mises à jour automatiques sont signées séparément et vérifiées avant installation.",
  },
  {
    icon: Cpu,
    title: "Linux et macOS",
    badge: "Non pris en charge",
    tone: "outline",
    text: "Éclat Launcher est conçu pour Windows 10 et Windows 11 (64 bits) uniquement.",
  },
];

export function Roadmap() {
  const release = useRelease();

  return (
    <section id="transparence" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <Reveal>
            <p className="kicker">Transparence</p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Ce qui manque encore.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              Éclat Launcher avance étape par étape et ne promet que ce qu'il
              fait. Voici les limites actuelles, écrites noir sur blanc.
            </p>

            <div className="mt-6 rounded-2xl border border-line bg-panel/60 p-4">
              <p className="text-[12.5px] leading-relaxed text-subtle">
                Projet jeune et actif : la version {release.version} est
                publiée, et chaque mise à jour corrige ou ajoute des fonctions
                réelles. Aucune fonctionnalité vide n'est affichée pour « faire
                vivant ».
              </p>
              <a
                href={`${REPO_URL}#limites-connues`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded text-[12px] font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Lire toutes les limites connues
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <ButtonLink
              href={`${REPO_URL}/releases`}
              variant="secondary"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5"
            >
              Suivre les versions
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </Reveal>

          <Reveal delay={100}>
            <ul
              className={cn(
                cardStyles,
                "divide-y divide-line overflow-hidden rounded-[22px]",
              )}
            >
              {limits.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-panel-strong text-subtle">
                    <item.icon
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-[14px] font-semibold tracking-tight text-text">
                        {item.title}
                      </h3>
                      <span
                        className={
                          item.tone === "warning"
                            ? "inline-flex items-center rounded-full border border-warning/25 bg-warning/10 px-2.5 py-0.5 text-[10.5px] font-medium tracking-wide text-warning"
                            : "inline-flex items-center rounded-full border border-line-strong bg-transparent px-2.5 py-0.5 text-[10.5px] font-medium tracking-wide text-muted"
                        }
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
