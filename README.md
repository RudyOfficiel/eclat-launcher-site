# Éclat Launcher — Site officiel

Site vitrine d'Éclat Launcher, le launcher Minecraft Java Edition pour Windows 10 et 11.
Interface React en français, construite avec Vite, TypeScript et Tailwind CSS 4, dans la
même identité que l'application : fond sombre, accent ambre, logo étoile et polices Sora
et Inter.

**Site en ligne :** <https://rudyofficiel.github.io/eclat-launcher-site/>

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
[![Dépôt de l'application](https://img.shields.io/badge/application-eclat--launcher-f5a524.svg)](https://github.com/RudyOfficiel/eclat-launcher)

**NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.**
Éclat Launcher est un projet indépendant, non approuvé ni associé à Mojang Studios ou Microsoft.

![Capture de l'application affichée sur le site](public/captures/v0.8.2/01-accueil.png)

## Contenu du site

- **Accueil** : présentation, capture de l'application et bouton de téléchargement.
- **Fonctionnalités** : premier démarrage avec pseudo, cinq moteurs de jeu, mods, modpacks
  et packs de textures et shaders Modrinth, statistiques locales, badges, sauvegardes,
  mises à jour signées, téléchargements vérifiés, apparence.
- **Aperçu** : galerie à onglets avec huit captures de l'application (accueil, En jeu,
  mods, modpacks, packs de textures, shaders, mises à jour, téléchargement), utilisable à
  la souris et aux flèches du clavier.
- **Nouveautés** : lit les notes des trois dernières Releases publiées sur GitHub et les
  affiche en titres et listes simples ; la dernière version est ouverte par défaut.
- **Télécharger** : lit la dernière Release publiée sur GitHub (liste des Releases,
  brouillons exclus, préversions publiées incluses) et affiche la version, la taille et le
  lien de l'installeur. Si l'API n'a pas encore répondu au clic, le bouton attend la
  réponse avant d'ouvrir le fichier. En cas d'échec réseau, la version de repli (v0.8.2)
  reste affichée. La section rappelle aussi la configuration requise et l'avertissement
  SmartScreen.
- **Transparence** : les limites réelles du projet, reprises du README de l'application.
- **FAQ** et pied de page avec les liens GitHub, la licence MIT et la mention Mojang.
- **Référencement et partage** : `robots.txt`, `sitemap.xml`, icône Apple, données
  structurées du logiciel et page 404 autonome.

Le site est en thème sombre par défaut et propose un thème clair ; le choix est gardé dans
le stockage local du navigateur. Aucun compte, aucun cookie, aucun outil d'analyse.

## Statistiques privées

Une page séparée, sans lien depuis le site et non référencée par les moteurs de recherche,
affiche les statistiques de téléchargement du launcher :

<https://rudyofficiel.github.io/eclat-launcher-site/statistiques.html>

Elle lit directement l'API GitHub avec un jeton personnel, sans serveur ni secret dans le
site. Seul le compte GitHub `RudyOfficiel` est accepté : sans jeton, ou avec le jeton d'un
autre compte, la page n'affiche aucune donnée.

Pour entrer, créer un jeton personnel à accès limité (fine-grained) sur GitHub :

1. Ouvrir <https://github.com/settings/personal-access-tokens/new>.
2. Accès aux dépôts : « Only select repositories », puis `RudyOfficiel/eclat-launcher`.
3. Permissions du dépôt : **Contents → Read-only** (versions et téléchargements) et
   **Administration → Read-only** (vues du dépôt sur 14 jours).
4. Générer le jeton, le copier et le coller dans la page. Il reste dans le navigateur (onglet
   courant, ou appareil si la case « Se souvenir sur cet appareil » est cochée) et n'est
   envoyé qu'à `api.github.com`.

Un jeton classique avec la seule portée `public_repo` fonctionne aussi. La page montre les
téléchargements de l'installeur par version et au total, les téléchargements de la dernière
version stable (nouvelles installations et mises à jour automatiques), les vérifications de
mise à jour demandées à GitHub par les launchers installés, les vues du dépôt GitHub et les
principales sources sur 14 jours. GitHub compte des téléchargements et des vues, pas des
personnes uniques : une même personne qui réinstalle ou met à jour plusieurs fois compte
plusieurs fois. Le launcher n'envoie aucune télémétrie ; ces chiffres viennent uniquement des
fichiers téléchargés depuis GitHub. Au build, `statistiques.html` reçoit une politique de
sécurité du contenu (CSP) qui limite les scripts au site et les connexions à
`api.github.com` ; en développement, le serveur Vite n'applique pas cette politique.

## Développement

```bash
npm ci
npm run dev      # serveur local sur http://localhost:3000
npm run build    # vérification TypeScript + build de production dans dist/
npm run preview  # sert le build sur le port 3000 (arrête npm run dev d'abord)
```

## Déploiement

Chaque push sur `main` déclenche le workflow GitHub Actions
`.github/workflows/deploy.yml` : il installe les dépendances, compile le site et le
publie sur GitHub Pages à l'adresse
<https://rudyofficiel.github.io/eclat-launcher-site/>. Le build utilise des chemins
relatifs (`base: "./"` dans `vite.config.ts`), donc le site fonctionne aussi sous un
sous-chemin ou sur un domaine personnalisé.

Dans les paramètres GitHub du dépôt, la source de GitHub Pages doit être réglée sur
**GitHub Actions** (déjà fait pour ce dépôt). Les balises `canonical`, `og:url`,
`og:image` et `twitter:image` de `index.html`, les données structurées JSON-LD,
`public/robots.txt`, `public/sitemap.xml` et `public/404.html` pointent en absolu vers
`https://rudyofficiel.github.io/eclat-launcher-site/` : à mettre à jour si le site passe
sur un domaine personnalisé.

## Structure

```text
.github/workflows/deploy.yml   build et publication sur GitHub Pages
index.html              page HTML (métadonnées, thème initial)
statistiques.html       page privée des statistiques (non liée depuis le site)
public/
  brand/mark.svg        logo étoile
  backgrounds/hero.jpg  image de fond
  captures/v0.8.2/      captures de l'application (dossier versionné pour éviter
                        les anciennes images en cache)
  og-image-v0.8.2.png   image de partage 1200 × 630 de la version 0.8.2
  apple-touch-icon.png  icône 180 × 180 pour l'écran d'accueil mobile
  theme-init.js         thème initial de la page des statistiques (script externe pour la CSP)
  404.html              page d'erreur autonome
  robots.txt            autorisation des moteurs de recherche
  sitemap.xml           plan du site
src/
  components/           sections du site (Header, Hero, Stats, Features, Gallery, ReleaseNotes,
                        Download, Roadmap, Faq, Footer) et briques communes (Logo, icônes,
                        ui, Reveal)
  hooks/useTheme.ts     thème sombre/clair persisté
  lib/release.tsx       dernière Release publiée et notes des trois dernières (avec repli et
                        attente au clic)
  lib/stats.ts          lecture des statistiques GitHub, calculs et stockage du jeton
  stats/                page privée des statistiques (connexion par jeton, tableau de bord)
  lib/asset.ts          chemins des fichiers de public/ adaptés au sous-chemin
  lib/cn.ts             fusion des classes Tailwind
  styles/globals.css    thème, animations et variables CSS
```

## Dépôt de l'application

L'application, son moteur Rust et ses releases se trouvent dans
[RudyOfficiel/eclat-launcher](https://github.com/RudyOfficiel/eclat-launcher).

## Licence et mentions

Code publié sous licence [MIT](LICENSE).

Minecraft est une marque de Mojang Studios. Éclat Launcher n'est ni approuvé ni affilié à
Mojang Studios ou Microsoft. Les captures d'écran et l'image de fond proviennent du dépôt
de l'application.
