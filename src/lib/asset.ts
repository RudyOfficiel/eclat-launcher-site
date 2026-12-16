/**
 * Construit l'URL d'un fichier de public/ en respectant la base de
 * déploiement (racine en développement, sous-chemin sur GitHub Pages).
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
