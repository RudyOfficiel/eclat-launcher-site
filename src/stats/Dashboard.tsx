import type { ReactNode } from "react";
import {
  CircleAlert,
  Download,
  ExternalLink,
  GitFork,
  Info,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { cardStyles } from "../components/ui";
import { cn } from "../lib/cn";
import {
  LAUNCHER_REPO,
  TOKEN_MANAGE_URL,
  formatCount,
  formatDate,
  formatDateTime,
  formatDayMonth,
  formatPercent,
  plural,
  sharePercent,
  type StatsData,
  type TrafficDay,
} from "../lib/stats";

interface DashboardProps {
  data: StatsData;
  refreshing: boolean;
  refreshError: string | null;
  onRefresh: () => void;
  onSignOut: () => void;
}

const actionButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-panel px-4 text-[13px] font-semibold text-text transition-colors hover:border-line-strong hover:bg-panel-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:cursor-not-allowed disabled:opacity-60";

export function Dashboard({
  data,
  refreshing,
  refreshError,
  onRefresh,
  onSignOut,
}: DashboardProps) {
  const { releases, latest, totals, traffic, repo, viewer, fetchedAt } = data;
  const latestShare = latest
    ? sharePercent(latest.installerDownloads, totals.installerDownloads)
    : 0;
  const olderDownloads = latest
    ? Math.max(0, totals.installerDownloads - latest.installerDownloads)
    : totals.installerDownloads;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="kicker">Tableau de bord privé</p>
          <h1 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Statistiques du launcher
          </h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
            Téléchargements, mises à jour et activité GitHub d'Éclat Launcher.
            Les chiffres sont lus directement sur GitHub, à l'ouverture de la
            page.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            aria-busy={refreshing}
            className={actionButton}
          >
            <RefreshCw
              className={cn("h-4 w-4", refreshing && "animate-spin")}
              aria-hidden="true"
            />
            {refreshing ? "Actualisation…" : "Actualiser"}
          </button>
          <button type="button" onClick={onSignOut} className={actionButton}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Quitter
          </button>
        </div>
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-subtle">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck
            className="h-3.5 w-3.5 text-accent"
            aria-hidden="true"
          />
          Connecté en tant que{" "}
          <span className="font-medium text-muted">@{viewer.login}</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>Actualisé le {formatDateTime(fetchedAt)}</span>
      </p>

      {refreshError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/10 px-3.5 py-3 text-[12.5px] leading-relaxed text-danger"
        >
          <CircleAlert
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            Actualisation impossible : {refreshError} Les chiffres affichés
            restent ceux du chargement précédent.
          </span>
        </div>
      )}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={<Download className="h-[18px] w-[18px]" aria-hidden="true" />}
          label="Téléchargements du launcher"
          value={formatCount(totals.installerDownloads)}
          hint={`Installeur Windows, toutes versions (${plural(totals.releaseCount, "version publiée", "versions publiées")})`}
          tone="accent"
        />
        <KpiCard
          icon={<Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />}
          label="Téléchargements de la dernière version"
          value={latest ? formatCount(latest.installerDownloads) : "—"}
          hint={
            latest
              ? `${latest.tag} · installations et mises à jour confondues (${formatPercent(latestShare)} des téléchargements)`
              : "Aucune version publiée pour l'instant"
          }
          tone="accent"
        />
        <KpiCard
          icon={<RefreshCw className="h-[18px] w-[18px]" aria-hidden="true" />}
          label="Vérifications de mise à jour"
          value={latest ? formatCount(latest.updateChecks) : "—"}
          hint="Demandes de vérification reçues par GitHub pour la dernière version"
        />
        <KpiCard
          icon={<Users className="h-[18px] w-[18px]" aria-hidden="true" />}
          label="Visiteurs du dépôt GitHub"
          value={
            traffic.available ? formatCount(traffic.views.uniques) : "—"
          }
          hint={
            traffic.available
              ? `${plural(traffic.views.views, "vue de page", "vues de page")} sur les 14 derniers jours`
              : "Permission Administration (lecture) requise sur le jeton"
          }
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className={cn(cardStyles, "flex flex-col p-6")}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="kicker">Dernière mise à jour</p>
              <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-text">
                {latest ? (
                  <>
                    Version <span className="text-accent">{latest.tag}</span>
                  </>
                ) : (
                  "Aucune version"
                )}
              </h2>
            </div>
            {latest && (
              <span className="inline-flex items-center rounded-lg border border-line bg-panel-strong px-2.5 py-1 text-[11.5px] text-muted">
                Publiée le {formatDate(latest.publishedAt)}
              </span>
            )}
          </div>

          {latest ? (
            <>
              <div className="mt-5 flex items-end gap-2.5">
                <span className="font-display text-[40px] font-semibold leading-none tracking-tight text-text">
                  {formatPercent(latestShare)}
                </span>
                <span className="max-w-[220px] pb-1 text-[12.5px] leading-snug text-muted">
                  des téléchargements de l'installeur concernent la dernière
                  version
                </span>
              </div>
              <div
                className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-panel-strong"
                role="img"
                aria-label={`${formatPercent(latestShare)} des téléchargements de l'installeur concernent la version ${latest.tag}`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ffca63] to-[#f5a524]"
                  style={{ width: `${latestShare}%` }}
                />
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                {plural(
                  latest.installerDownloads,
                  "téléchargement",
                  "téléchargements",
                )}{" "}
                de l'installeur {latest.tag} sur{" "}
                {formatCount(totals.installerDownloads)} au total.{" "}
                {olderDownloads > 0
                  ? `${plural(olderDownloads, "téléchargement", "téléchargements")} concernent les versions précédentes.`
                  : "Toutes les installations concernent cette version."}
              </p>
              <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-bg/50 p-4">
                  <p className="min-h-[2.4em] text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.14em] text-subtle">
                    Installeur {latest.tag}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-text">
                    {formatCount(latest.installerDownloads)}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    Nouvelles installations et mises à jour automatiques
                    confondues.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-bg/50 p-4">
                  <p className="min-h-[2.4em] text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.14em] text-subtle">
                    Vérifications de mise à jour
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-text">
                    {formatCount(latest.updateChecks)}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    Demandes de vérification reçues par GitHub pour cette
                    version.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-5 text-[13px] leading-relaxed text-muted">
              Aucune version publiée n'a encore été trouvée sur GitHub.
            </p>
          )}
        </section>

        <section className={cn(cardStyles, "flex flex-col p-6")}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="kicker">Activité GitHub</p>
              <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-text">
                14 derniers jours
              </h2>
            </div>
            <span className="inline-flex items-center gap-3 text-[12px] text-subtle">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {plural(repo.stars, "étoile", "étoiles")}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                {plural(repo.forks, "fork", "forks")}
              </span>
            </span>
          </div>

          {traffic.available ? (
            <>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-[32px] font-semibold leading-none tracking-tight text-text">
                    {formatCount(traffic.views.uniques)}
                  </span>
                  <span className="text-[12.5px] text-muted">
                    {traffic.views.uniques > 1
                      ? "visiteurs uniques"
                      : "visiteur unique"}
                  </span>
                </p>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-[22px] font-semibold leading-none tracking-tight text-text">
                    {formatCount(traffic.views.views)}
                  </span>
                  <span className="text-[12.5px] text-muted">
                    {traffic.views.views > 1 ? "vues de page" : "vue de page"}
                  </span>
                </p>
              </div>

              <DailyViewsChart days={traffic.views.days} />

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                  Principales sources
                </p>
                {traffic.referrers.length > 0 ? (
                  <ul className="mt-2.5 space-y-2">
                    {traffic.referrers.slice(0, 4).map((referrer) => (
                      <li
                        key={referrer.source}
                        className="flex items-center justify-between gap-3 text-[12.5px]"
                      >
                        <span className="truncate text-text">
                          {referrer.source}
                        </span>
                        <span className="shrink-0 text-subtle">
                          {plural(
                            referrer.uniques,
                            "visiteur unique",
                            "visiteurs uniques",
                          )}{" "}
                          · {plural(referrer.views, "vue", "vues")}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    Aucune source externe enregistrée par GitHub pour l'instant.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="mt-5 flex flex-1 flex-col justify-center rounded-2xl border border-line bg-bg/50 p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                <KeyRound className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[13px] font-medium text-text">
                {traffic.reason === "forbidden"
                  ? "Vues du dépôt non accessibles avec ce jeton"
                  : "Vues du dépôt momentanément indisponibles"}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                {traffic.reason === "forbidden" ? (
                  <>
                    Pour voir les visiteurs et les vues des 14 derniers jours,
                    ajoute la permission{" "}
                    <strong className="font-medium text-text">
                      Administration → Lecture seule
                    </strong>{" "}
                    au jeton (sur le dépôt {LAUNCHER_REPO}). Les
                    téléchargements restent visibles.
                  </>
                ) : traffic.reason === "rate-limit" ? (
                  <>
                    La limite de l'API GitHub est atteinte pour les vues du
                    dépôt. Actualise plus tard ; les téléchargements restent
                    visibles.
                  </>
                ) : (
                  <>
                    GitHub n'a pas répondu pour les vues du dépôt. Actualise
                    dans un instant ; les téléchargements restent visibles.
                  </>
                )}
              </p>
              {traffic.reason === "forbidden" && (
                <a
                  href={TOKEN_MANAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded text-[12.5px] font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  Gérer mes jetons GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </section>
      </div>

      <section className={cn(cardStyles, "mt-5 overflow-hidden")}>
        <div className="flex flex-col gap-1 border-b border-line px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">Détail</p>
            <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-text">
              Toutes les versions
            </h2>
          </div>
          <p className="text-[12px] text-subtle">
            De la plus récente à la plus ancienne
          </p>
        </div>

        {releases.length === 0 ? (
          <p className="px-6 py-8 text-[13px] text-muted">
            Aucune version publiée pour l'instant.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <caption className="sr-only">
                Téléchargements de l'installeur et vérifications de mise à jour
                par version d'Éclat Launcher
              </caption>
              <thead>
                <tr className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Version
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Publication
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Installeur
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Vérif. de mise à jour
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Part
                  </th>
                </tr>
              </thead>
              <tbody>
                {releases.map((release) => {
                  const isLatest = latest?.tag === release.tag;
                  const share = sharePercent(
                    release.installerDownloads,
                    totals.installerDownloads,
                  );
                  return (
                    <tr
                      key={release.tag}
                      className={cn(
                        "border-t border-line text-[13px]",
                        isLatest && "bg-accent/5",
                      )}
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap px-6 py-3.5 text-left font-normal"
                      >
                        <span className="flex items-center gap-2">
                          <a
                            href={release.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              "inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                              isLatest
                                ? "border-accent/30 bg-accent-soft text-accent"
                                : "border-line bg-panel-strong text-muted hover:border-line-strong hover:text-text",
                            )}
                          >
                            {release.tag}
                          </a>
                          {isLatest && (
                            <span className="rounded-full border border-accent/25 bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                              Dernière
                            </span>
                          )}
                          {release.prerelease && (
                            <span className="rounded-full border border-line bg-panel-strong px-2 py-0.5 text-[10px] font-medium text-subtle">
                              Préversion
                            </span>
                          )}
                        </span>
                      </th>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[12.5px] text-muted">
                        {formatDate(release.publishedAt)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-[12.5px] text-text">
                        {formatCount(release.installerDownloads)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-[12.5px] text-muted">
                        {formatCount(release.updateChecks)}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="flex items-center gap-2.5">
                          <span className="h-1.5 w-24 overflow-hidden rounded-full bg-panel-strong">
                            <span
                              className={cn(
                                "block h-full rounded-full",
                                isLatest
                                  ? "bg-gradient-to-r from-[#ffca63] to-[#f5a524]"
                                  : "bg-accent/45",
                              )}
                              style={{ width: `${share}%` }}
                            />
                          </span>
                          <span className="w-14 text-right font-mono text-[11.5px] text-subtle">
                            {formatPercent(share)}
                          </span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-line-strong bg-bg/40 text-[12.5px] font-semibold text-text">
                  <td className="px-6 py-3.5" colSpan={2}>
                    Total ·{" "}
                    {plural(
                      totals.releaseCount,
                      "version",
                      "versions",
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono">
                    {formatCount(totals.installerDownloads)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono">
                    {formatCount(totals.updateChecks)}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-[11.5px] text-subtle">
                    {totals.installerDownloads > 0 ? "100 %" : "—"}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>

      <section className={cn(cardStyles, "mt-5 p-6")}>
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
            <Info className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[15px] font-semibold tracking-tight text-text">
            Comment lire ces chiffres
          </h2>
        </div>
        <ul className="mt-4 grid gap-3 text-[12.5px] leading-relaxed text-muted lg:grid-cols-2">
          <li className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
            />
            <span>
              <strong className="font-semibold text-text">
                Téléchargements :
              </strong>{" "}
              GitHub compte chaque téléchargement du fichier d'installation,
              pas chaque personne. Une même personne qui réinstalle ou met à
              jour plusieurs fois compte donc plusieurs fois.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
            />
            <span>
              <strong className="font-semibold text-text">
                Mises à jour :
              </strong>{" "}
              au démarrage, le launcher demande à GitHub s'il existe une
              version plus récente (au plus une fois toutes les 24 h). S'il y
              en a une, la mise à jour télécharge l'installeur de la nouvelle
              version : ces téléchargements sont donc comptés avec les
              nouvelles installations. Seules les versions stables sont
              proposées par la mise à jour automatique : la dernière version
              affichée est la dernière version stable publiée.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
            />
            <span>
              <strong className="font-semibold text-text">
                Vérifications de mise à jour :
              </strong>{" "}
              nombre de demandes envoyées à GitHub par les launchers installés
              pour la version affichée. Cela compte des vérifications, pas des
              personnes uniques.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
            />
            <span>
              <strong className="font-semibold text-text">
                Activité GitHub :
              </strong>{" "}
              vues des pages du dépôt GitHub sur les 14 derniers jours, avec
              les visiteurs uniques estimés par GitHub. Les visites du site
              vitrine ne sont pas mesurées.
            </span>
          </li>
        </ul>
        <p className="mt-4 border-t border-line pt-4 text-[12px] leading-relaxed text-subtle">
          Le launcher n'envoie aucune télémétrie : ces chiffres viennent
          uniquement des fichiers téléchargés depuis GitHub. Ton jeton et ces
          données restent dans ce navigateur.
        </p>
      </section>
    </main>
  );
}

function KpiCard({
  icon,
  label,
  value,
  hint,
  tone = "default",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "accent";
}) {
  return (
    <div className={cn(cardStyles, "flex h-full flex-col p-5")}>
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-xl border",
            tone === "accent"
              ? "border-accent/20 bg-accent-soft text-accent"
              : "border-line bg-panel-strong text-muted",
          )}
        >
          {icon}
        </span>
        <p className="text-[12px] font-medium leading-snug text-muted">
          {label}
        </p>
      </div>
      <p className="mt-4 font-display text-[34px] font-semibold leading-none tracking-tight text-text">
        {value}
      </p>
      <p className="mt-2.5 text-[12px] leading-relaxed text-subtle">{hint}</p>
    </div>
  );
}

function DailyViewsChart({ days }: { days: TrafficDay[] }) {
  if (days.length === 0) return null;
  const max = Math.max(1, ...days.map((day) => day.views));
  const first = days[0];
  const last = days[days.length - 1];
  const summary = days
    .map(
      (day) =>
        `${formatDayMonth(day.day)} : ${plural(day.views, "vue", "vues")}, ${plural(day.uniques, "visiteur unique", "visiteurs uniques")}`,
    )
    .join(" ; ");
  return (
    <div className="mt-5">
      <div
        role="img"
        aria-label={`Vues du dépôt par jour, du ${formatDate(first.day)} au ${formatDate(last.day)}. ${summary}.`}
        className="flex h-24 items-end gap-1.5"
      >
        {days.map((day) => {
          const height =
            day.views > 0 ? Math.max(6, Math.round((day.views / max) * 100)) : 3;
          return (
            <div
              key={day.day}
              title={`${formatDate(day.day)} : ${plural(day.views, "vue", "vues")}, ${plural(day.uniques, "visiteur unique", "visiteurs uniques")}`}
              className="flex h-full flex-1 items-end"
            >
              <div
                className={cn(
                  "w-full rounded-t-[4px]",
                  day.views > 0 ? "bg-accent/80" : "bg-line-strong",
                )}
                style={{ height: `${height}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-subtle">
        <span>{formatDayMonth(first.day)}</span>
        <span>{formatDayMonth(last.day)}</span>
      </div>
    </div>
  );
}
