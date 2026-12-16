import { Check, Monitor, ShieldCheck, Sparkles } from "lucide-react";
import { asset } from "../lib/asset";
import { REPO_URL, useRelease } from "../lib/release";
import { GithubIcon, WindowsIcon } from "./icons";
import { ButtonLink } from "./ui";

const guarantees = ["Sans compte", "Aucune télémétrie", "Licence MIT"];

export function Hero() {
  const release = useRelease();

  return (
    <section id="accueil" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20">
        <img
          src={asset("backgrounds/hero.jpg")}
          alt=""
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
            10 et 11. Profils isolés, téléchargements vérifiés, Java
            automatique, mods Modrinth et sauvegardes : tout y est, en français.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink
              href={release.downloadUrl}
              variant="primary"
              size="lg"
              className="eclat-cta-glow w-full whitespace-nowrap sm:w-auto"
            >
              <WindowsIcon className="h-[18px] w-[18px]" />
              Télécharger pour Windows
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
            className="absolute -inset-8 -z-10 rounded-[48px] bg-accent/15 blur-3xl"
          />

          <div className="relative rounded-[26px] border border-line-strong bg-panel/70 p-1.5 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-2">
            <div className="overflow-hidden rounded-[20px] border border-line bg-bg">
              <img
                src={asset("captures/01-accueil.png")}
                width={1280}
                height={860}
                alt="La page d'accueil d'Éclat Launcher : profil actif, bouton JOUER et démarrage en 5 étapes."
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="animate-eclat-float absolute -top-5 right-4 hidden items-center gap-2.5 rounded-2xl border border-line-strong bg-bg/85 px-3.5 py-2.5 text-xs font-medium text-text shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl md:flex">
            <Monitor className="h-4 w-4 text-accent" aria-hidden="true" />
            Windows 10 / 11 · 64 bits
          </div>

          <div className="animate-eclat-float absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-line-strong bg-bg/90 px-4 py-3 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl [animation-delay:1.2s] sm:flex">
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
