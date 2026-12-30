# NÀYA — Boutique de mode immersive (récapitulatif)

Boutique e-commerce immersive en **un seul fichier** (HTML/CSS/JS, sans framework),
pensée pour le **mobile et les connexions faibles**. Prix en **FCFA**, commande par **WhatsApp**.
Exemple de rendu dans le style de la référence **ZOE ABJ** (grands boubous colorés, décors jardin).

---

## 🔗 Voir le site (démo en ligne)
**https://claude.ai/artifact/CxNnenkrmdCreUvtiyj2dd**

---

## 📂 Les fichiers du projet
| Fichier | À quoi ça sert |
|---|---|
| `index.html` | **Le site complet** (toutes les sections, panier, admin). ~59 Ko. |
| `assets/img/` | Images des tenues (détourées) + vignettes jardin (`_shot`). |
| `assets/vid/` | Vidéos verticales des Nouveautés (légères). |
| `GUIDE-prompt-et-brief.md` | **Le prompt maître** à me redonner + la fiche d'infos, pour refaire ce type de site. |
| `QUESTIONNAIRE-client.md` | **Questionnaire prêt à envoyer** au client (il répond à côté de chaque point). |
| `defile.html` | Démo autonome de la seule section Défilé. |

---

## 🧩 Ce que contient le site
1. **Ouverture** — le nom se dessine puis se remplit.
2. **Défilé** — file de tenues, l'avant net et grand, le fond/bouton/titre à la couleur de la tenue.
3. **Nouveautés** — vidéos verticales (auto, muettes, boucle, son au toucher).
4. **Collection** — grille masonry, filtres par couleur et par arrivage, décors jardin.
5. **Accorder** — le client donne la couleur de son accessoire (ou une photo) → 3 tenues assorties.
6. **Fiche produit** — grande photo, zoom tissu, tailles, livraison, panier, tenues même couleur.
7. **Showroom** — mot de la fondatrice, adresse, horaires, WhatsApp, itinéraire.

➕ Panier envoyé en **message WhatsApp clair**, **espace admin protégé**, transition « tissu »,
**version calme** si les animations sont désactivées, boutons lisibles sur toute couleur.

---

## 🔁 Pour refaire ce genre de site pour un client
1. Envoyez-lui **`QUESTIONNAIRE-client.md`** → il renvoie ses réponses + photos/vidéos.
2. Reprenez **`GUIDE-prompt-et-brief.md`**, remplissez les `[...]` avec ses réponses, joignez ses visuels
   (ou demandez de générer des exemples), et donnez-moi le tout.
3. Je montre d'abord le **Défilé (3 tenues)** pour validation, puis on construit le reste.

💡 Le plus décisif pour un rendu « identique » : **un exemple de site/compte que le client aime**
(lien, captures ou courte vidéo) + des **visuels produit cohérents** (même type de vêtement, même décor).

---

## ⚙️ À régler avant une vraie mise en ligne
- Remplacer le **numéro WhatsApp** de démo (`+227 90 00 00 00`).
- Changer le **mot de passe admin** de démo (`naya2025`) et le sécuriser côté serveur.
- Fournir les **vraies photos/vidéos** du client (sans jamais modifier couleurs ni motifs).
