import { useEffect, useRef, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../lib/cn";
import { REPO_URL } from "../lib/release";
import { GithubIcon } from "./icons";
import { LogoMark } from "./Logo";
import { ButtonLink } from "./ui";

const navLinks = [
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#apercu", label: "Aperçu" },
  { href: "#nouveautes", label: "Nouveautés" },
  { href: "#telecharger", label: "Télécharger" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 16;
      if (next === scrolledRef.current) return;
      scrolledRef.current = next;
      setScrolled(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || menuOpen
          ? "border-line bg-bg/95 shadow-[0_18px_50px_-34px_rgba(0,0,0,0.9)]"
          : "border-transparent bg-bg/60",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-5 sm:px-8">
        <a
          href="#accueil"
          aria-label="Éclat Launcher — retour en haut de page"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          <LogoMark className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
          <span className="flex items-baseline gap-2">
            <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-text">
              ÉCLAT
            </span>
            <span className="hidden text-[10.5px] font-medium tracking-[0.22em] text-subtle min-[380px]:inline">
              LAUNCHER
            </span>
          </span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="ml-auto hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-muted transition-colors hover:bg-panel-strong/70 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Activer le thème clair"
                : "Activer le thème sombre"
            }
            title={theme === "dark" ? "Thème clair" : "Thème sombre"}
            className="grid h-9 w-9 place-items-center rounded-xl text-muted transition-colors hover:bg-panel-strong/70 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <span key={theme} className="inline-flex animate-eclat-pop">
              {theme === "dark" ? (
                <Sun className="h-[17px] w-[17px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[17px] w-[17px]" aria-hidden="true" />
              )}
            </span>
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir le dépôt GitHub d'Éclat Launcher"
            title="GitHub"
            className="hidden h-9 w-9 place-items-center rounded-xl text-muted transition-colors hover:bg-panel-strong/70 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:grid"
          >
            <GithubIcon className="h-[17px] w-[17px]" />
          </a>

          <ButtonLink
            href="#telecharger"
            variant="primary"
            size="sm"
            className="ml-1 hidden sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Télécharger
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid h-9 w-9 place-items-center rounded-xl text-muted transition-colors hover:bg-panel-strong/70 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-line bg-bg lg:hidden"
        >
          <nav
            aria-label="Navigation mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-5 pb-5 pt-3 sm:px-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-3 text-[14px] font-medium text-muted transition-colors hover:bg-panel-strong/70 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2">
              <ButtonLink
                href="#telecharger"
                onClick={() => setMenuOpen(false)}
                variant="primary"
                size="md"
                className="flex-1"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Télécharger
              </ButtonLink>
              <ButtonLink
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir le dépôt GitHub"
                variant="secondary"
                size="md"
                className="w-11 px-0"
              >
                <GithubIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
