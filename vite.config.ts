import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Politique de sécurité du contenu de la page privée des statistiques, ajoutée
 * au build seulement (le serveur de développement injecte des scripts inline).
 * La page garde un jeton GitHub dans le navigateur : les scripts et les
 * connexions sont limités au site et à api.github.com.
 */
const STATS_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src https://api.github.com",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

function statsCspPlugin(): Plugin {
  return {
    name: "eclat-stats-csp",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        if (!context.filename.endsWith("statistiques.html")) return html;
        return html.replace(
          "<head>",
          `<head>\n    <meta http-equiv="Content-Security-Policy" content="${STATS_CSP}" />`,
        );
      },
    },
  };
}

export default defineConfig({
  // Chemins relatifs : le site fonctionne à la racine comme sous
  // /eclat-launcher-site/ sur GitHub Pages, ou sur un domaine personnalisé.
  base: "./",
  plugins: [react(), tailwindcss(), statsCspPlugin()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
  build: {
    target: "es2022",
    sourcemap: false,
    rollupOptions: {
      // Le site public (index.html) et la page privée des statistiques
      // (statistiques.html), non liée depuis le site.
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        statistiques: resolve(import.meta.dirname, "statistiques.html"),
      },
    },
  },
});
