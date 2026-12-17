import { useState, type KeyboardEvent } from "react";
import {
  Download,
  Gamepad2,
  Home,
  Images,
  PackageOpen,
  Puzzle,
  Sparkles,
  Sun,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { asset } from "../lib/asset";
import { cn } from "../lib/cn";
import { Reveal } from "./Reveal";
import { cardStyles } from "./ui";

interface Shot {
  id: string;
  tab: string;
  title: string;
  text: string;
  icon: LucideIcon;
  src: string;
  alt: string;
  width: number;
  height: number;
  portrait?: boolean;
}

const shots: Shot[] = [
  {
    id: "accueil",
    tab: "Accueil",
    title: "Accueil",
    text: "Pseudo du joueur, version sélectionnée (26.4 avec Fabric), bouton JOUER et progression en 4 étapes. S'il manque la version ou le loader, Éclat propose de l'installer d'abord.",
    icon: Home,
    src: "captures/v0.8.2/01-accueil.png",
    alt: "Page d'accueil d'Éclat Launcher : pseudo du joueur, version 26.4 avec Fabric, bouton JOUER et étapes de lancement.",
    width: 1280,
    height: 900,
  },
  {
    id: "en-jeu",
    tab: "En jeu",
    title: "En jeu",
    text: "Dès que Minecraft est lancé, l'accueil passe au vert avec le badge « En jeu » et le bouton « Arrêter le jeu ».",
    icon: Gamepad2,
    src: "captures/v0.8.2/08-accueil-en-jeu.png",
    alt: "Page d'accueil d'Éclat Launcher en état En jeu : progression terminée en vert et bouton Arrêter le jeu.",
    width: 1280,
    height: 900,
  },
  {
    id: "mods",
    tab: "Mods",
    title: "Mods",
    text: "Les mods les plus téléchargés sur Modrinth pour ta version et ton loader, sans recherche. Chaque fichier est vérifié par SHA-1 et les dépendances requises sont installées.",
    icon: Puzzle,
    src: "captures/v0.8.2/02-mods.png",
    alt: "Onglet Mods d'Éclat Launcher montrant les mods les plus téléchargés sur Modrinth, dont Fabric API et Sodium.",
    width: 1280,
    height: 900,
  },
  {
    id: "modpacks",
    tab: "Modpacks",
    title: "Modpacks",
    text: "Les modpacks .mrpack les plus téléchargés sur Modrinth, filtrés pour ta version et ton loader. Le fichier et chaque élément déclaré sont vérifiés par SHA-1 avant l'installation.",
    icon: PackageOpen,
    src: "captures/v0.8.2/07-modpacks.png",
    alt: "Onglet Modpacks d'Éclat Launcher montrant les modpacks .mrpack les plus téléchargés sur Modrinth, dont Fabulously Optimized.",
    width: 1280,
    height: 900,
  },
  {
    id: "packs-de-textures",
    tab: "Packs de textures",
    title: "Packs de textures",
    text: "Les packs de textures les plus téléchargés sur Modrinth pour ta version, vérifiés par SHA-1 et placés dans le dossier resourcepacks. Aucun loader n'est requis.",
    icon: Images,
    src: "captures/v0.8.2/05-packs-de-textures.png",
    alt: "Onglet Packs de textures d'Éclat Launcher montrant les packs les plus téléchargés sur Modrinth, dont Fresh Animations.",
    width: 1280,
    height: 900,
  },
  {
    id: "shaders",
    tab: "Shaders",
    title: "Shaders",
    text: "Les shaders les plus téléchargés sur Modrinth, vérifiés par SHA-1 et placés dans le dossier shaderpacks. Il faut Iris ou OptiFine pour les activer en jeu.",
    icon: Sun,
    src: "captures/v0.8.2/06-shaders.png",
    alt: "Onglet Shaders d'Éclat Launcher montrant les shaders les plus téléchargés sur Modrinth, dont Complementary Shaders.",
    width: 1280,
    height: 900,
  },
  {
    id: "mises-a-jour",
    tab: "Mises à jour",
    title: "Mises à jour",
    text: "Un bandeau doré prévient quand une nouvelle version est prête. Tu confirmes, Éclat vérifie la signature du paquet, l'installe et redémarre.",
    icon: Sparkles,
    src: "captures/v0.8.2/03-bandeau-mise-a-jour.png",
    alt: "Bandeau doré d'Éclat Launcher annonçant une mise à jour disponible au-dessus de la page d'accueil.",
    width: 1280,
    height: 900,
  },
  {
    id: "telechargement",
    tab: "Téléchargement",
    title: "Téléchargement animé",
    text: "Aperçu animé du téléchargement d'une mise à jour : progression, vérification de la signature puis installation, sans quitter le launcher.",
    icon: Download,
    src: "captures/v0.8.2/04-telechargement-anime.gif",
    alt: "Aperçu animé du téléchargement d'une mise à jour dans Éclat Launcher, avec un anneau de progression doré.",
    width: 450,
    height: 541,
    portrait: true,
  },
];

export function Gallery() {
  const [activeId, setActiveId] = useState(shots[0].id);
  const activeIndex = Math.max(
    0,
    shots.findIndex((shot) => shot.id === activeId),
  );
  const active = shots[activeIndex] ?? shots[0];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : shots.length - 1;
    const nextIndex = (index + step) % shots.length;
    setActiveId(shots[nextIndex].id);
    document.getElementById(`onglet-${shots[nextIndex].id}`)?.focus();
  }

  return (
    <section
      id="apercu"
      className="relative overflow-hidden border-y border-line bg-bg-elevated/40 py-20 sm:py-28"
    >
      <span
        aria-hidden="true"
        className="eclat-orb eclat-orb-soft pointer-events-none -left-40 top-10"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="kicker">Aperçu</p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Un launcher qui a de l'allure.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Captures de l'application : accueil, partie en cours, mods,
              modpacks, packs de textures, shaders, mises à jour et
              téléchargement.
            </p>
          </div>
          <p className="hidden shrink-0 items-center gap-2 text-[12px] text-subtle md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {shots.length} aperçus de l'application
          </p>
        </Reveal>

        <Reveal className="mt-10" delay={80}>
          <div className={cn(cardStyles, "rounded-[24px] p-2.5 sm:p-3")}>
            <div
              role="tablist"
              aria-label="Captures de l'application"
              className="flex flex-wrap gap-1.5 px-1.5 pb-2.5 pt-1 sm:px-2"
            >
              {shots.map((shot, index) => {
                const selected = shot.id === active.id;
                return (
                  <button
                    key={shot.id}
                    id={`onglet-${shot.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panneau-${shot.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(shot.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[12.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                      selected
                        ? "border-accent/30 bg-accent-soft text-accent"
                        : "border-transparent text-muted hover:border-line hover:bg-panel-strong/70 hover:text-text",
                    )}
                  >
                    <shot.icon className="h-4 w-4" aria-hidden="true" />
                    {shot.tab}
                  </button>
                );
              })}
            </div>

            {shots.map((shot) => {
              const selected = shot.id === active.id;
              return (
                <div
                  key={shot.id}
                  id={`panneau-${shot.id}`}
                  role="tabpanel"
                  aria-labelledby={`onglet-${shot.id}`}
                  hidden={!selected}
                  tabIndex={0}
                  className="overflow-hidden rounded-[18px] border border-line bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <div
                    className={
                      shot.portrait
                        ? "flex items-center justify-center bg-gradient-to-b from-panel-strong/60 to-bg px-3 py-6"
                        : undefined
                    }
                  >
                    {selected && (
                      <img
                        src={asset(shot.src)}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "block h-auto",
                          shot.portrait
                            ? "mx-auto max-h-[560px] w-auto max-w-full rounded-[12px]"
                            : "w-full",
                          "animate-eclat-fade",
                        )}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            <div
              key={`legende-${active.id}`}
              className="animate-eclat-fade flex flex-col gap-1.5 px-4 py-4 sm:flex-row sm:items-start sm:gap-4 sm:px-5"
            >
              <h3 className="shrink-0 font-display text-[15px] font-semibold tracking-tight text-text sm:w-48">
                {active.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-muted">
                {active.text}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
