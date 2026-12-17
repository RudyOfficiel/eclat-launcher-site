// Doit rester synchronisé avec STORAGE_KEY dans src/hooks/useTheme.ts.
// Fichier externe (pas de script inline) pour respecter la CSP de
// statistiques.html en production.
try {
  var stored = localStorage.getItem("eclat-site-theme");
  if (stored === "light" || stored === "dark") {
    document.documentElement.dataset.theme = stored;
  }
} catch (error) {}
