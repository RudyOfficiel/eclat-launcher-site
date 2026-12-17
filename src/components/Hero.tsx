import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle, Monitor, ShieldCheck, Sparkles } from "lucide-react";
import { asset } from "../lib/asset";
import { cn } from "../lib/cn";
import { REPO_URL, useLatestDownload } from "../lib/release";
import { GithubIcon, WindowsIcon } from "./icons";
import { ButtonLink } from "./ui";

const guarantees = ["Sans compte", "Aucune télémétrie", "Licence MIT"];

export function Hero() {
  const { release, href, onClick, pending } = useLatestDownload();
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  // Les orbes et les badges flottants ne s'animent que lorsque le héros est
  // visible et que l'onglet est actif : aucun calcul inutile pendant le reste
  // du défilement.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let inView = true;
    const sync = () => setPaused(!inView || document.hidden);
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              sync();
            },
            { rootMargin: "100px 0px" },
          )
        : null;
    observer?.observe(node);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className={cn(
        "relative isolate overflow-hidden",
        paused && "hero-paused",
      )}
    >
      <div className="absolute inset-0 -z-20">
        <img
          src={asset("backgrounds/hero.jpg")}
          alt=""
          decoding="async"
          className="hero-backdrop h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
      <span aria-hidden="true" className="eclat-orb eclat-orb-a -z-10" />
      <span aria-hidden="true" className="eclat-orb eclat-orb-b -z-10" />

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 pb-20 pt-32 sm:px-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:items-center xl:gap-10 xl:pb-28 xl:pt-40">
        <div className="animate-eclat-rise">
          <span className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1.5 text-[11px] font-medium tracking-wide text-accent">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Vanilla · Fabric · Quilt · Forge · NeoForge
          </span>

          <h1 className="text-balance mt-5 font-display text-[36px] font-semibold leading-[1.07] tracking-tight text-text sm:text-[46px] xl:text-[50px]">
            Votre prochain monde commence ici.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            Éclat Launcher installe et lance Minecraft Java Edition sur Windows
            10 et 11. Cinq moteurs de jeu, téléchargements vérifiés, Java
            automatique, mods, modpacks, packs de textures et shaders Modrinth,
            sauvegardes : tout y est, en français.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
                <WindowsIcon className="h-[18px] w-[18px]" />
              )}
              {pending ? "Vérification de la version…" : "Télécharger pour Windows"}
            </ButtonLink>
            <ButtonLink
              href={REPO_URL}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full whitespace-nowrap sm:w-auto"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
              Voir sur GitHub
            </ButtonLink>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-subtle">
            Version {release.version} · Windows 10 / 11 · 64 bits ·{" "}
            {release.sizeLabel} · Gratuit et open source
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-muted">
            {guarantees.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-eclat-rise relative mx-auto w-full max-w-[760px] [animation-delay:160ms] xl:max-w-none">
          <div
            aria-hidden="true"
            className="eclat-glow absolute -inset-8 -z-10 rounded-[48px]"
          />

          <div className="relative rounded-[26px] border border-line-strong bg-panel/90 p-1.5 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)] sm:p-2">
            <div className="overflow-hidden rounded-[20px] border border-line bg-bg">
              <img
                src={asset("captures/v0.8.2/01-accueil.png")}
                width={1280}
                height={900}
                alt="La page d'accueil d'Éclat Launcher : pseudo du joueur, version 26.4 avec Fabric, bouton JOUER et étapes de lancement."
                decoding="async"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="animate-eclat-float absolute -top-5 right-4 hidden items-center gap-2.5 rounded-2xl border border-line-strong bg-bg/95 px-3.5 py-2.5 text-xs font-medium text-text shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] md:flex">
            <Monitor className="h-4 w-4 text-accent" aria-hidden="true" />
            Windows 10 / 11 · 64 bits
          </div>

          <div className="animate-eclat-float absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-line-strong bg-bg/95 px-4 py-3 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] [animation-delay:1.2s] sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
              <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[12.5px] font-semibold text-text">
                Fichiers vérifiés
              </span>
              <span className="mt-0.5 block text-[11px] text-subtle">
                SHA-1 avant chaque installation
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
