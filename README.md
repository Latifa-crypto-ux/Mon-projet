# Études de reproduction — Portfolio

Reproductions de deux landing pages « award-style » repérées sur TikTok, pour un portfolio de création.

## ⭐ Projet « pro » recommandé : `studio/` (Vite + GSAP)

La version la plus aboutie et la plus fidèle est le projet **Vite** dans [`studio/`](studio/) :
multi-pages, **GSAP ScrollSmoother + SplitText + ScrollTrigger**, Lenis, 3D **Spline** (tailleur) et
photos libres (gâteaux). Installation :

```bash
cd studio && npm install && npm run dev
```

Voir [`studio/README.md`](studio/README.md) pour le détail (build, hébergement, scène Spline).

---

## Versions simples (fichiers HTML autonomes)

En plus du projet Vite, chaque étude existe en **deux variantes** d'un seul fichier HTML :

- une version **auto-contenue (SVG/CSS)** → fonctionne partout, y compris en *artifact* Claude partageable ;
- une version **« réelle » à héberger soi-même** → vraie 3D Spline / vraies photos (bloquées dans les artifacts).

## Fichiers

| Fichier | Rôle | Notes |
|---|---|---|
| `index.html` | Accueil portfolio | Relie les deux études et leurs variantes |
| `zee-dev.html` | Tailleur **Zee_dev** — version SVG | Silhouettes vectorielles, artifact-safe |
| `zee-dev-spline.html` | Tailleur **Zee_dev** — version **3D Spline** | Vraie scène Spline dans le hero + fallback SVG |
| `dot.html` | Mini-gâteaux **DOT.** — version SVG | Gâteaux vectoriels, artifact-safe |
| `dot-photos.html` | Mini-gâteaux **DOT.** — version **photos** | Vraies photos (`assets/dot/`) |
| `assets/dot/*.webp` | Photos de desserts | Source : [TheMealDB](https://www.themealdb.com) (base ouverte) |

## Comment c'est fait (même moteur que les originaux)

- **Lenis** — smooth scroll.
- **GSAP + ScrollTrigger** — révélations au scroll, parallaxe, split-text, bandeaux, carrousel.
- Typo : **Cormorant Garamond** (Zee_dev) · **Fraunces** (DOT.).
- `prefers-reduced-motion` respecté ; formulaires gérés côté client (pas de backend).

### La 3D Spline (`zee-dev-spline.html`)

Le hero charge une **vraie scène Spline** via le composant web `<spline-viewer>`, avec dégradé de
lisibilité et **repli automatique** sur les silhouettes SVG si la 3D échoue, sur mobile/tactile, ou en
`prefers-reduced-motion` (la 3D est lourde).

**Mettre TA propre scène** (ex. un costume que tu modélises) :

1. Dans Spline : **Export → Spline Viewer**, copie l'URL `https://prod.spline.design/.../scene.splinecode`
   (une scène *Community* doit d'abord être *remix* puis exportée — elle n'a pas d'URL `.splinecode` sinon).
2. Dans `zee-dev-spline.html`, remplace la constante :
   ```js
   var SPLINE_SCENE_URL = "https://prod.spline.design/XXXX/scene.splinecode";
   ```
3. Laisse `""` pour revenir aux silhouettes SVG uniquement.

> Le badge « Built with Spline » est affiché volontairement : les conditions de Spline demandent de le garder.
> La scène par défaut est une démo publique Spline (figure sombre) servant de mannequin — à remplacer par la tienne.

### Les photos (`dot-photos.html`)

Les illustrations SVG sont remplacées par de vraies photos de desserts dans `assets/dot/`.
Ce sont des **placeholders** issus de [TheMealDB](https://www.themealdb.com) (base de données ouverte) :
pour un vrai projet, remplace-les par de la photographie dont tu détiens les droits.

## Lancer en local

```bash
python3 -m http.server 8080   # puis http://localhost:8080
```

## Héberger

Dépose le dossier sur **GitHub Pages**, **Netlify** ou **Vercel** — fichiers statiques, rien à configurer.
Les versions SVG (`zee-dev.html`, `dot.html`) sont aussi publiées comme *artifacts* Claude partageables.

> Marques, textes et produits sont fictifs : ce sont des *études de design* à but de démonstration.
