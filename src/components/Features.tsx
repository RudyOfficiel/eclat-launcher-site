import {
  Archive,
  ChartColumn,
  Images,
  Layers3,
  PackageOpen,
  Palette,
  Puzzle,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Trophy,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { Reveal } from "./Reveal";
import { cardStyles } from "./ui";

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: UserRound,
    title: "Premier démarrage simple",
    text: "Tu choisis ton pseudo (3 à 16 caractères) au premier lancement, puis ta version dans l'onglet Versions\u00A0: Vanilla, Fabric, Quilt, Forge ou NeoForge. Le pseudo se change à tout moment d'un clic sur le crayon.",
  },
  {
    icon: Layers3,
    title: "Cinq moteurs de jeu",
    text: "Vanilla, Fabric, Quilt, Forge ou NeoForge. Éclat télécharge les fichiers officiels et exige l'empreinte SHA-1 de l'installateur avant de l'exécuter.",
  },
  {
    icon: Puzzle,
    title: "Mods Modrinth intégrés",
    text: "Les mods les plus téléchargés s'affichent sans recherche, pour ta version et ton loader. Les dépendances requises sont installées et chaque fichier est vérifié.",
  },
  {
    icon: PackageOpen,
    title: "Modpacks Modrinth (.mrpack)",
    text: "Les modpacks les plus téléchargés s'affichent pour ta version. Chaque fichier est vérifié par SHA-1, les overrides sont appliqués dans l'ordre et un seul modpack est suivi par version.",
  },
  {
    icon: Images,
    title: "Packs de textures et shaders",
    text: "Les plus téléchargés sur Modrinth s'installent avec vérification SHA-1, sans loader requis. Pour les shaders en jeu, il faut Iris ou OptiFine.",
  },
  {
    icon: Rocket,
    title: "Lancement sans console",
    text: "Le Java requis par la version est téléchargé automatiquement au premier lancement si besoin. Sous Windows, seule la fenêtre de Minecraft s'ouvre\u00A0: aucun terminal visible.",
  },
  {
    icon: ChartColumn,
    title: "Statistiques locales",
    text: "Temps de jeu total, plus longue session, mods installés, mondes détectés, série actuelle avec flamme animée et série max, graphique sur 14 jours et historique des 10 dernières parties. Tout reste sur ton PC.",
  },
  {
    icon: Trophy,
    title: "Badges facultatifs",
    text: "20 badges à débloquer\u00A0: paliers de temps de jeu, séries de jours, marathon de 2 h, mods installés… Avec une célébration animée, et désactivables dans les paramètres.",
  },
  {
    icon: ShieldCheck,
    title: "Téléchargements vérifiés",
    text: "Empreinte SHA-1 obligatoire pour Mojang, Java, Forge, NeoForge, mods, modpacks, packs de textures et shaders. Reprise après coupure et fichiers déjà valides conservés.",
  },
  {
    icon: Archive,
    title: "Sauvegardes complètes",
    text: "Archive .zip de tes mondes, réglages, packs de ressources, shaders et captures. Restauration avec sauvegarde de sécurité, export et import de tes réglages et sauvegardes.",
  },
  {
    icon: RefreshCw,
    title: "Mises à jour signées",
    text: "Éclat vérifie les mises à jour au démarrage, te demande confirmation, contrôle la signature du paquet puis redémarre tout seul.",
  },
  {
    icon: Palette,
    title: "À ton image",
    text: "Thème sombre par défaut, thème clair, couleur d'accent, animations légères, pages chargées à la demande et petits sons synthétisés désactivables.",
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="kicker">Fonctionnalités</p>
          <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Tout ce qu'il faut pour jouer, sans détour.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Installe, choisis ta version et joue : Éclat s'occupe des
            téléchargements, de Java, des loaders et des vérifications. Rien
            d'inutile, rien d'inventé.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={(index % 3) * 70}
              className="h-full"
            >
              <article
                className={cn(
                  cardStyles,
                  "card-hover group flex h-full flex-col p-6",
                )}
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                  <feature.icon
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-display text-[15px] font-semibold tracking-tight text-text">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {feature.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
