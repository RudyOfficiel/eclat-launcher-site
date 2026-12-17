import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ChevronDown,
  CircleAlert,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { LogoMark } from "../components/Logo";
import { cardStyles } from "../components/ui";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../lib/cn";
import {
  LAUNCHER_REPO,
  LAUNCHER_REPO_URL,
  OWNER,
  TOKEN_CLASSIC_URL,
  TOKEN_CREATE_URL,
  clearStoredToken,
  errorMessage,
  isAuthError,
  loadStats,
  readStoredToken,
  storeToken,
  type StatsData,
} from "../lib/stats";
import { Dashboard } from "./Dashboard";

type Phase = "gate" | "loading" | "error" | "ready";

const primaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#ffca63] to-[#f5a524] px-5 text-sm font-semibold text-accent-contrast shadow-[0_14px_40px_-16px_rgba(245,165,36,0.75)] transition-[transform,filter] duration-150 hover:brightness-105 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-panel px-5 text-sm font-semibold text-text transition-colors hover:border-line-strong hover:bg-panel-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:cursor-not-allowed disabled:opacity-60";

export function StatsPage() {
  const { theme, toggleTheme } = useTheme();
  const [phase, setPhase] = useState<Phase>("gate");
  const [token, setToken] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);
  const [data, setData] = useState<StatsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [gateMessage, setGateMessage] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const startSession = useCallback(
    async (candidate: string, rememberChoice: boolean) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;
      setPhase("loading");
      setToken(candidate);
      setRemember(rememberChoice);
      setError(null);
      setData(null);
      setRefreshError(null);
      setRefreshing(false);
      try {
        const stats = await loadStats(candidate, controller.signal);
        if (controller.signal.aborted) return;
        storeToken(candidate, rememberChoice);
        setData(stats);
        setGateMessage(null);
        setPhase("ready");
      } catch (caught) {
        if (controller.signal.aborted) return;
        if (isAuthError(caught)) {
          clearStoredToken();
          setGateMessage(errorMessage(caught));
          setToken(null);
          setPhase("gate");
          return;
        }
        setError(errorMessage(caught));
        setPhase("error");
      }
    },
    [],
  );

  useEffect(() => {
    const stored = readStoredToken();
    if (stored) {
      setRemember(stored.remembered);
      void startSession(stored.token, stored.remembered);
    }
    return () => controllerRef.current?.abort();
  }, [startSession]);

  const handleRefresh = useCallback(async () => {
    if (!token) return;
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setRefreshing(true);
    setRefreshError(null);
    try {
      const stats = await loadStats(token, controller.signal);
      if (controller.signal.aborted) return;
      setData(stats);
    } catch (caught) {
      if (controller.signal.aborted) return;
      if (isAuthError(caught)) {
        clearStoredToken();
        setGateMessage(errorMessage(caught));
        setToken(null);
        setData(null);
        setPhase("gate");
        return;
      }
      setRefreshError(errorMessage(caught));
    } finally {
      if (!controller.signal.aborted) setRefreshing(false);
    }
  }, [token]);

  const signOut = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    clearStoredToken();
    setToken(null);
    setData(null);
    setError(null);
    setGateMessage(null);
    setRefreshError(null);
    setRefreshing(false);
    setPhase("gate");
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
      >
        <div className="eclat-glow absolute -top-48 right-[-14%] h-[560px] w-[680px]" />
      </div>

      <header className="relative z-10 border-b border-line bg-bg/85">
        <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center gap-3 px-5 sm:px-8">
          <a
            href="./"
            aria-label="Éclat Launcher — retour au site"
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

          <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <LockKeyhole className="h-3 w-3" aria-hidden="true" />
            Privé
          </span>

          <div className="ml-auto flex items-center gap-1.5">
            {phase === "ready" && data && (
              <span className="mr-1 hidden items-center gap-1.5 text-[12px] text-muted sm:inline-flex">
                <ShieldCheck
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                @{data.viewer.login}
              </span>
            )}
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
              {theme === "dark" ? (
                <Sun className="h-[17px] w-[17px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[17px] w-[17px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex flex-1 flex-col">
        {phase === "gate" && (
          <Gate
            message={gateMessage}
            onSubmit={(candidate, rememberChoice) => {
              setGateMessage(null);
              void startSession(candidate, rememberChoice);
            }}
          />
        )}

        {phase === "loading" && <LoadingScreen />}

        {phase === "error" && (
          <ErrorScreen
            message={error ?? "Une erreur inattendue est survenue."}
            onRetry={() => {
              if (token) void startSession(token, remember);
            }}
            onSignOut={signOut}
          />
        )}

        {phase === "ready" && data && (
          <Dashboard
            data={data}
            refreshing={refreshing}
            refreshError={refreshError}
            onRefresh={() => void handleRefresh()}
            onSignOut={signOut}
          />
        )}
      </div>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-[12px] leading-relaxed text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Page privée, sans lien depuis le site et non référencée. Les chiffres
            sont lus sur l'API GitHub et le jeton reste dans ce navigateur.
          </p>
          <a
            href={`${LAUNCHER_REPO_URL}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded font-medium text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Releases GitHub
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function Gate({
  message,
  onSubmit,
}: {
  message: string | null;
  onSubmit: (token: string, remember: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [visible, setVisible] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmit(trimmed, remember);
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-5 py-12 sm:px-8 sm:py-16">
      <div className="w-full max-w-lg">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-accent/25 bg-accent-soft text-accent shadow-[0_14px_40px_-18px_rgba(245,165,36,0.65)]">
            <LockKeyhole className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="kicker mt-6">Espace privé</p>
          <h1 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Statistiques du launcher
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
            Téléchargements, mises à jour et activité GitHub d'Éclat Launcher.
            Cet espace est réservé à son propriétaire : colle un jeton GitHub
            pour entrer.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={cn(cardStyles, "mt-7 p-6 sm:p-7")}
        >
          <label
            htmlFor="stats-token"
            className="text-[13px] font-semibold text-text"
          >
            Jeton GitHub
          </label>
          <div className="relative mt-2">
            <KeyRound
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle"
              aria-hidden="true"
            />
            <input
              id="stats-token"
              name="token"
              type={visible ? "text" : "password"}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="github_pat_…"
              aria-invalid={message ? true : undefined}
              aria-describedby={message ? "stats-token-error" : undefined}
              className="h-12 w-full rounded-xl border border-line bg-bg/70 pl-11 pr-12 font-mono text-[13px] text-text outline-none transition-[border-color,box-shadow] placeholder:text-subtle focus:border-accent/60 focus:ring-2 focus:ring-accent/25"
            />
            <button
              type="button"
              onClick={() => setVisible((current) => !current)}
              aria-label={visible ? "Masquer le jeton" : "Afficher le jeton"}
              title={visible ? "Masquer le jeton" : "Afficher le jeton"}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-subtle transition-colors hover:bg-panel-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {visible ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed text-muted">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
            />
            <span>
              Se souvenir sur cet appareil
              <span className="block text-subtle">
                Le jeton est gardé dans ce navigateur. Sinon, il est oublié à
                la fermeture du navigateur.
              </span>
            </span>
          </label>

          {message && (
            <div
              id="stats-token-error"
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/10 px-3.5 py-3 text-[12.5px] leading-relaxed text-danger"
            >
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!value.trim()}
            className={cn(primaryButton, "mt-5 w-full")}
          >
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
            Voir les statistiques
          </button>
          <p className="mt-3 text-center text-[11.5px] leading-relaxed text-subtle">
            Le jeton reste dans ce navigateur et n'est envoyé qu'à GitHub.
            Seul le compte {OWNER} est accepté.
          </p>
        </form>

        <details
          className={cn(
            cardStyles,
            "release-item group mt-4 bg-panel/70 px-5",
          )}
        >
          <summary className="flex cursor-pointer items-center justify-between gap-3 py-4 text-[13px] font-medium text-text">
            <span className="flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 text-accent" aria-hidden="true" />
              Comment créer le jeton ?
            </span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-panel-strong text-subtle transition-all duration-200 group-open:rotate-180 group-open:border-accent/25 group-open:bg-accent-soft group-open:text-accent">
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-line pb-5 pt-4 text-[12.5px] leading-relaxed text-muted">
            <ol className="list-decimal space-y-2.5 pl-4 marker:font-semibold marker:text-accent">
              <li>
                Ouvre{" "}
                <a
                  href={TOKEN_CREATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  la page des jetons GitHub
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>{" "}
                (Settings → Developer settings → Personal access tokens →
                Fine-grained tokens → Generate new token).
              </li>
              <li>
                Nom : « Statistiques Éclat ». Accès aux dépôts : « Only select
                repositories », puis{" "}
                <code className="font-mono text-[11.5px] text-text">
                  {OWNER}/{LAUNCHER_REPO}
                </code>
                .
              </li>
              <li>
                Permissions du dépôt :{" "}
                <strong className="font-semibold text-text">Contents</strong> →{" "}
                <em>Read-only</em> (versions et téléchargements) et{" "}
                <strong className="font-semibold text-text">
                  Administration
                </strong>{" "}
                → <em>Read-only</em> (vues du dépôt sur 14 jours).
              </li>
              <li>
                Choisis une durée (30 jours ou plus), génère le jeton, copie-le
                et colle-le ci-dessus.
              </li>
            </ol>
            <p className="mt-3 text-[12px] text-subtle">
              Un jeton classique avec la seule portée{" "}
              <code className="font-mono text-[11.5px] text-muted">
                public_repo
              </code>{" "}
              fonctionne aussi :{" "}
              <a
                href={TOKEN_CLASSIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                créer un jeton classique
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>
          </div>
        </details>
      </div>
    </main>
  );
}

function LoadingScreen() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16 sm:px-8">
      <div
        role="status"
        aria-live="polite"
        className={cn(
          cardStyles,
          "flex w-full max-w-md flex-col items-center p-8 text-center",
        )}
      >
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/20 bg-accent-soft text-accent">
          <LoaderCircle
            className="h-5 w-5 animate-spin"
            aria-hidden="true"
          />
        </span>
        <p className="mt-4 font-display text-lg font-semibold tracking-tight text-text">
          Lecture des statistiques…
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Vérification du jeton et chargement des versions depuis GitHub.
        </p>
      </div>
    </main>
  );
}

function ErrorScreen({
  message,
  onRetry,
  onSignOut,
}: {
  message: string;
  onRetry: () => void;
  onSignOut: () => void;
}) {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-14 sm:px-8">
      <div className={cn(cardStyles, "w-full max-w-lg p-6 text-center sm:p-8")}>
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-warning/25 bg-warning/10 text-warning">
          <CircleAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="text-balance mt-4 font-display text-2xl font-semibold tracking-tight text-text">
          Impossible de charger les statistiques
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
          {message}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className={cn(primaryButton, "h-11 px-5 text-sm")}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Réessayer
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className={secondaryButton}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Changer de jeton
          </button>
        </div>
      </div>
    </main>
  );
}
