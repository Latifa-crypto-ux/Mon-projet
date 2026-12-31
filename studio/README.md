# Studio — reproductions fidèles (Vite + GSAP)

Version « projet pro » des deux études : un vrai projet **Vite** multi-pages, avec le **même moteur
d'animation que les sites originaux** — **GSAP** (ScrollSmoother + SplitText + ScrollTrigger),
**Lenis** disponible, 3D **Spline** pour le tailleur, photos libres pour les gâteaux.

## Pages

| Route | Site | Techniques |
|---|---|---|
| `/` | Accueil | — |
| `/tailleur/` | **Zee_dev** (tailleur, sombre) | Hero **3D Spline** + fallback SVG, **sections plein écran épinglées**, ScrollSmoother, SplitText |
| `/gateaux/` | **DOT.** (mini-gâteaux, éditorial) | Vraies photos, **scènes épinglées**, ScrollSmoother, SplitText, storytelling au scroll |

**Mises en scène partagées** (dans `src/smooth.js`) : **préchargeur** (compteur + rideau),
**curseur personnalisé** (anneau réactif, auto-désactivé sur tactile), **transitions entre pages**
(rideau à la navigation + entrée rapide), **mode clair/sombre** (bouton en bas à gauche, mémorisé ;
défaut = thème natif de chaque site : tailleur sombre, DOT. clair), révélations et parallax au scroll.

## Prérequis

- **Node.js ≥ 18** (testé avec Node 22). npm fourni avec Node.

## Installation & lancement

```bash
cd studio
npm install        # installe gsap, lenis, vite
npm run dev        # serveur de dev -> http://localhost:5173
```

## Build de production

```bash
npm run build      # génère studio/dist/
npm run preview    # prévisualise le build -> http://localhost:4173
```

## Hébergement

Déploie le dossier **`studio/dist/`** (dossier de publication) sur **Netlify**, **Vercel** ou
**GitHub Pages**. La `base` Vite est relative (`./`), donc ça marche aussi dans un sous-dossier.

## Structure

```
studio/
├─ index.html            # accueil
├─ tailleur/index.html   # page tailleur
├─ gateaux/index.html    # page gâteaux
├─ vite.config.js        # build multi-pages
└─ src/
   ├─ base.css           # resets + overlays + utilitaires partagés
   ├─ smooth.js          # moteur : GSAP + ScrollSmoother + SplitText + helpers
   ├─ tailleur.css / .js
   ├─ gateaux.css / .js
   ├─ home.css / .js
   └─ assets/gateaux/    # photos (.webp), importées par Vite (hashées)
```

## Mettre ta propre scène Spline (tailleur)

Dans `src/tailleur.js`, remplace la constante :

```js
const SPLINE_SCENE_URL = 'https://prod.spline.design/XXXX/scene.splinecode';
```

Pour l'obtenir : Spline → **Export → Spline Viewer** → copie l'URL `…/scene.splinecode`
(une scène *Community* doit d'abord être *remix* puis exportée). Laisse `''` pour n'utiliser que les
silhouettes SVG. La 3D est **désactivée automatiquement** sur mobile/tactile et en `prefers-reduced-motion`
(repli sur les SVG). Le badge « Built with Spline » est conservé volontairement (conditions de Spline).

## Notes

- GSAP est **gratuit, tous plugins inclus** depuis la v3.13.
- `prefers-reduced-motion` est respecté (pas de smooth-scroll ni d'animations).
- Les photos sont des **placeholders libres** — voir `src/assets/gateaux/CREDITS.md`.
- Marques, textes et produits sont **fictifs** : études de design à but de démonstration.
