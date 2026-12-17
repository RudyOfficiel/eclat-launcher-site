import type { ReactNode } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { ISSUES_URL, REPO_URL } from "../lib/release";
import { ButtonLink } from "./ui";
import { Reveal } from "./Reveal";

interface FaqEntry {
  question: string;
  answer: ReactNode;
}

const codeClass =
  "rounded-md border border-line bg-panel-strong px-1.5 py-0.5 font-mono text-[12px] text-text";

const faqs: FaqEntry[] = [
  {
    question: "Éclat Launcher est-il gratuit ?",
    answer:
      "Oui. Éclat Launcher est gratuit et son code est publié sous licence MIT sur GitHub. Il ne contient aucun fichier de Minecraft ni de Java : ces fichiers sont téléchargés depuis les serveurs officiels et restent soumis à leurs propres conditions.",
  },
  {
    question: "Ai-je besoin d'un compte Microsoft ?",
    answer:
      "Non. La version actuelle fonctionne en mode local : tu choisis ton pseudo hors ligne au premier démarrage. La connexion Microsoft n'est pas encore disponible, donc les serveurs en ligne qui exigent une authentification Mojang refusent ces connexions. Tu peux en revanche rejoindre les serveurs Minecraft qui acceptent les joueurs avec une version crack de Minecraft.",
  },
  {
    question: "Pourquoi Windows affiche-t-il « Éditeur inconnu » ?",
    answer:
      "L'installeur n'a pas de certificat de signature Windows (Authenticode). Windows peut donc afficher « Éditeur inconnu » ou un avertissement SmartScreen. Clique sur « Informations complémentaires » puis « Exécuter quand même » uniquement si tu as téléchargé le fichier depuis les Releases officielles du dépôt. Les mises à jour automatiques sont signées séparément (minisign) et vérifiées avant installation.",
  },
  {
    question: "Où sont rangées mes données ?",
    answer: (
      <>
        Tout reste sur ton PC, dans{" "}
        <code className={codeClass}>%APPDATA%\EclatLauncher</code> : réglages,
        versions de jeu, sauvegardes, journaux et fichiers partagés. Aucun
        compte, aucun mot de passe, aucune publicité et aucune télémétrie. Les
        seules requêtes réseau servent à télécharger Minecraft, Java, les
        loaders, les mods, les modpacks, les packs de textures et les shaders
        depuis Mojang, Modrinth, Fabric, Quilt, Forge, NeoForge, et à vérifier
        les mises à jour sur GitHub.
      </>
    ),
  },
  {
    question: "Éclat Launcher est-il un produit officiel Minecraft ?",
    answer:
      "Non. Éclat Launcher est un projet indépendant, non approuvé ni associé à Mojang Studios ou Microsoft. Minecraft est une marque de Mojang Studios. L'application ne redistribue aucun fichier de Minecraft : elle les télécharge depuis les serveurs officiels.",
  },
  {
    question: "Quelles versions de Minecraft sont prises en charge ?",
    answer:
      "Éclat affiche la liste réelle des versions Mojang, avec ou sans instantanés, et installe Vanilla, Fabric, Quilt, Forge ou NeoForge. Une seule version est testée en profondeur pour l'instant : la 26.4. Les versions anciennes à assets virtuels ne sont pas garanties.",
  },
  {
    question:
      "Puis-je installer des modpacks, des packs de textures et des shaders ?",
    answer:
      "Oui. Éclat cherche les contenus les plus téléchargés sur Modrinth pour ta version : les modpacks .mrpack sont vérifiés par SHA-1 avant l'installation, avec un seul modpack suivi par version. Les packs de textures et les shaders sont aussi vérifiés puis placés dans les dossiers de la version ; il faut Iris ou OptiFine pour utiliser les shaders en jeu.",
  },
  {
    question: "Sur quels ordinateurs fonctionne-t-il ?",
    answer:
      "Windows 10 (version 1803 ou plus récente) et Windows 11, en 64 bits. Microsoft Edge WebView2 est nécessaire (présent par défaut sur Windows 11 et Windows 10 récent). Le Java requis par la version est téléchargé automatiquement au premier lancement si besoin, ou Éclat utilise un Java déjà installé sur ton PC. Linux et macOS ne sont pas pris en charge.",
  },
  {
    question: "Puis-je jouer en multijoueur ?",
    answer:
      "Oui. Le mode local utilise un pseudo hors ligne : tu peux rejoindre les serveurs Minecraft qui acceptent les joueurs avec une version crack de Minecraft. Les serveurs en ligne qui exigent une authentification Mojang refusent ces connexions, car la connexion Microsoft n'est pas encore disponible.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="border-y border-line bg-bg-elevated/40 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <p className="kicker">Questions fréquentes</p>
          <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Tu te demandes sûrement…
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Une autre question ? Ouvre une issue sur GitHub : le dépôt et le
            code source sont publics.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <ButtonLink
              href={ISSUES_URL}
              variant="secondary"
              size="md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Poser une question
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={`${REPO_URL}/blob/main/PRIVACY.md`}
              variant="ghost"
              size="md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 text-[13px]"
            >
              Lire la politique de confidentialité
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="faq-item group rounded-2xl border border-line bg-panel/95 px-5 transition-colors open:border-accent/25 open:bg-panel"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left text-[14px] font-medium text-text">
                  {faq.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-panel-strong text-subtle transition-all duration-200 group-open:rotate-180 group-open:border-accent/25 group-open:bg-accent-soft group-open:text-accent">
                    <ChevronDown
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <p className="pb-4 pr-2 text-[13.5px] leading-relaxed text-muted sm:pr-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
