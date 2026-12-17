import type { ReactNode } from "react";
import { ChevronDown, ExternalLink, Newspaper } from "lucide-react";
import { cn } from "../lib/cn";
import {
  RELEASES_URL,
  useRecentReleases,
  type ReleaseNotes as ReleaseNotesData,
} from "../lib/release";
import { ButtonLink, cardStyles } from "./ui";
import { Reveal } from "./Reveal";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Paris",
});

function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

/** Rend le gras, le code et les liens https des notes, sans HTML brut. */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-text">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key++}
          className="rounded-md border border-line bg-panel-strong px-1.5 py-0.5 font-mono text-[11.5px] text-text"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(token);
      if (link) {
        nodes.push(
          <a
            key={key++}
            href={link[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
          >
            {link[1]}
          </a>,
        );
      }
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

interface NotesSection {
  title: string | null;
  items: { type: "bullet" | "paragraph"; text: string }[];
}

/** Transforme les notes Markdown de GitHub en titres et listes simples. */
function parseNotes(markdown: string): NotesSection[] {
  const sections: NotesSection[] = [];
  let current: NotesSection = { title: null, items: [] };
  let bullet: string | null = null;

  const flushBullet = () => {
    if (bullet !== null) {
      current.items.push({ type: "bullet", text: bullet });
      bullet = null;
    }
  };
  const flushSection = () => {
    flushBullet();
    if (current.title !== null || current.items.length > 0) {
      sections.push(current);
    }
  };

  for (const rawLine of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushBullet();
      continue;
    }
    const heading = /^(#{2,4})\s+(.*)$/.exec(line);
    if (heading) {
      flushSection();
      current = { title: heading[2].trim(), items: [] };
      continue;
    }
    const bulletMatch = /^[-*]\s+(.*)$/.exec(line);
    if (bulletMatch) {
      flushBullet();
      bullet = bulletMatch[1];
      continue;
    }
    if (bullet !== null) {
      bullet = `${bullet} ${line}`;
      continue;
    }
    current.items.push({ type: "paragraph", text: line });
  }
  flushSection();

  const withoutTechnical = sections.filter(
    (section) => section.items.length > 0 && section.title !== "Technique",
  );
  return withoutTechnical.length > 0
    ? withoutTechnical
    : sections.filter((section) => section.items.length > 0);
}

function NotesContent({ notes }: { notes: string }) {
  const sections = parseNotes(notes);
  if (sections.length === 0) {
    return (
      <p className="text-[13px] leading-relaxed text-muted">
        Aucune note détaillée pour cette version.
      </p>
    );
  }
  return (
    <div className="space-y-4">
      {sections.map((section, sectionIndex) => (
        <div key={`${section.title ?? "notes"}-${sectionIndex}`}>
          {section.title && (
            <h3 className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-subtle">
              {section.title}
            </h3>
          )}
          <ul className={cn("space-y-2", section.title && "mt-2.5")}>
            {section.items.map((item, itemIndex) => (
              <li
                key={itemIndex}
                className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
              >
                {item.type === "bullet" && (
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                  />
                )}
                <span className="min-w-0">{renderInline(item.text)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ReleaseCard({
  release,
  defaultOpen,
}: {
  release: ReleaseNotesData;
  defaultOpen: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="release-item group rounded-2xl border border-line bg-panel/95 px-5 transition-colors open:border-accent/25 open:bg-panel"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-4 py-4">
        <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center rounded-lg border border-accent/25 bg-accent-soft px-2.5 py-1 font-mono text-[11.5px] font-semibold text-accent">
            v{release.version}
          </span>
          <span className="text-[13px] font-medium text-text">
            Éclat Launcher
          </span>
          <span className="text-[11.5px] text-subtle">
            {formatDate(release.publishedAt)}
          </span>
        </span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-panel-strong text-subtle transition-all duration-200 group-open:rotate-180 group-open:border-accent/25 group-open:bg-accent-soft group-open:text-accent">
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </summary>
      <div className="border-t border-line pb-4 pt-3.5">
        <NotesContent notes={release.notes} />
        <a
          href={release.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded text-[12px] font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          Lire la release sur GitHub
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </details>
  );
}

export function ReleaseNotes() {
  const { releases, status } = useRecentReleases();

  return (
    <section id="nouveautes" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <p className="kicker">Nouveautés</p>
          <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Les dernières versions, en clair.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Les notes des trois dernières releases publiées sur GitHub
            s'affichent ici automatiquement. Pas de résumé inventé, pas de
            version oubliée.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <ButtonLink
              href={RELEASES_URL}
              variant="secondary"
              size="md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Toutes les versions
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={100}>
          {status === "loading" && (
            <div
              role="status"
              className={cn(
                cardStyles,
                "flex items-center gap-3 p-5 text-[13px] text-muted",
              )}
            >
              <Newspaper
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              Chargement des nouveautés depuis GitHub…
            </div>
          )}

          {status === "error" && (
            <div className={cn(cardStyles, "p-5")}>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                  <Newspaper
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  />
                </span>
                <p className="text-[13px] leading-relaxed text-muted">
                  Impossible de charger les nouveautés pour l'instant. Tu peux
                  lire les notes directement sur GitHub.
                </p>
              </div>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded text-[12.5px] font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Voir les releases sur GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {status === "ready" && (
            <div className="space-y-3">
              {releases.map((release, index) => (
                <ReleaseCard
                  key={release.version}
                  release={release}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
