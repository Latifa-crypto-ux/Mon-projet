# Études de reproduction — Portfolio

Reproductions **auto-contenues** (HTML / CSS / JS, sans dépendance de build) de deux landing pages
« award-style » repérées sur TikTok. Objectif : pièces de portfolio qui montrent la maîtrise
du *scroll storytelling* et de la direction artistique.

## Pages

| Fichier | Site reproduit | Style |
|---|---|---|
| `index.html` | Accueil portfolio | Index des deux études |
| `zee-dev.html` | **Zee_dev** — tailleur de luxe | Sombre, cinématographique, typo serif (Cormorant Garamond) |
| `dot.html` | **DOT.** — mini-gâteaux | Clair, éditorial, grande typo serif (Fraunces) |

## Comment c'est fait (même moteur que les originaux)

- **Lenis** — smooth scroll (défilement fluide).
- **GSAP + ScrollTrigger** — révélations au scroll, parallaxe, sections épinglées, headline en split-text.
- **Illustrations 100 % SVG inline** (costumes, gâteaux) + dégradés CSS pour la lumière/les tissus →
  **aucune image externe**, donc la page est identique en local, hébergée ou partagée.
- Polices via Google Fonts, scripts via CDN. `prefers-reduced-motion` respecté.
- Formulaires gérés côté client (pas de backend) ; `prefers-reduced-motion` désactive les animations.

## Lancer en local

Ouvre simplement un fichier dans le navigateur, ou sers le dossier :

```bash
python3 -m http.server 8080
# puis http://localhost:8080
```

## Héberger

Dépose le dossier sur **GitHub Pages**, **Netlify** ou **Vercel** — rien à configurer, ce sont des fichiers statiques.

> Marques, textes et produits sont fictifs : ce sont des *études de design* à but de démonstration.
