# Kit — Créer une boutique de mode immersive (style NÀYA / ZOE ABJ)

Deux outils : **(1)** un prompt à me donner, **(2)** la liste d'infos à récolter auprès du client.
Plus tu remplis les crochets `[...]`, plus le site sera juste du premier coup.

---

## 1) LE PROMPT MAÎTRE (à copier-coller et remplir)

> Agis comme directrice artistique **et** développeuse e-commerce de mode.
> Crée une **boutique en ligne immersive en un seul fichier HTML/CSS/JS** (vanilla, sans
> framework), **rapide sur téléphone et connexion faible**, pour la marque **[NOM DE MARQUE]**.
>
> **Marque** : [nom] — [ville, pays]. Devise **[FCFA / EUR / …]**. Commande via
> **WhatsApp [+indicatif numéro]**. Clientèle : **[femmes / hommes / les deux]**.
> **Slogan / accroche** : « [ex : Ici, on porte plus qu'un style.] ».
>
> **Style des vêtements** : [ex : grands boubous et kaftans colorés / prêt-à-porter minimaliste].
> **Ambiance visuelle** : très aérée ; **nom de la marque géant en filigrane** derrière les
> mannequins ; police **élégante** pour le logo, **simple** pour le reste ; **menu flottant
> arrondi en verre** ; **couleurs [vives / terreuses]** ; décors **[studio / jardin verdoyant / rue]**.
>
> **Sections (dans cet ordre)** :
> 1. **Ouverture** : le nom se dessine en trait puis se remplit.
> 2. **Défilé** : file de tenues ; celle de devant grande et nette, les autres petites et floues ;
>    on glisse pour avancer ; **le fond, le bouton et le titre prennent la couleur de la tenue** ;
>    affiche nom, prix, bouton « Choisir cette tenue ».
> 3. **Nouveautés** : **vidéos verticales** en carrousel, **lecture auto, muettes, en boucle**,
>    son activable au toucher ; fond flou tiré du visuel.
> 4. **Collection** : grille **masonry** (tailles variées) ; **filtres par couleur et par arrivage**.
> 5. **Accorder** : le client **donne la couleur de son accessoire** (pastille **ou photo** d'où on
>    extrait la teinte) → le site propose **3 tenues**, « même ton » ou « contraste ».
> 6. **Fiche produit** : grande photo, **zoom sur le tissu**, tailles, livraison, ajout au panier,
>    « tenues de la même couleur ».
> 7. **Showroom** : photo + mot de la fondatrice, adresse, horaires, WhatsApp, itinéraire.
>
> **Transition entre pages** : un gros plan de tissu traverse l'écran.
> **Panier** : envoyé en **message WhatsApp clair**. **Espace admin protégé** pour ajouter une
> tenue (nom, prix, photo, couleur, stock, tailles).
> **Obligatoire** : utilisable au doigt (tactile), images légères, **version calme** si les
> animations sont désactivées (prefers-reduced-motion), textes des boutons lisibles sur toute couleur.
>
> **Images** : **[je fournis les photos / tu les génères comme exemples]**.
> ⚠️ **Ne modifie jamais les couleurs ni les motifs des vraies photos produit.**
> [Si à générer : shooting de mannequins en **[boubous colorés]**, **visages visibles et souriants**,
> décor **[jardin]**, plein pied, format vertical.]
>
> **Référence** : [colle un lien ou décris un site/compte que le client aime — ex : « comme le
> site de la vidéo que je joins »].
>
> **Déroulé** : montre-moi d'abord **le Défilé avec 3 tenues** ; on continue si c'est réussi.
> **Si une info entre crochets manque, pose-moi la question avant de commencer.**

---

## 2) FICHE D'INFOS À DEMANDER AU CLIENT

### A. Identité de marque
- Nom exact de la marque + orthographe (accents, majuscules).
- Slogan / phrase d'accroche.
- Ville, pays, langue du site.
- Logo si existant (sinon je le compose en typographie).

### B. Contact & commande
- **Numéro WhatsApp** (format international, ex : +227 …).
- Email, Instagram/TikTok/Facebook.
- Mode de commande voulu : WhatsApp seul, ou + paiement en ligne plus tard.

### C. Produits (le cœur)
Pour **6 à 12 pièces** minimum :
- Nom de la pièce (ex : « Boubou Rubis »).
- **Prix** + devise.
- **Couleur dominante** (sert au thème et aux filtres).
- Tailles disponibles + **stock** par taille.
- Matière / description courte.
- Genre : femme / homme / mixte.
- Statut : nouveauté ou classique.

### D. Visuels (le plus important pour la ressemblance)
- **Photos en pied, détourées** (fond transparent) — ou l'autorisation de **générer** des exemples.
- **Vidéos verticales** (9:16) des tenues portées, pour les Nouveautés — ou génération.
- **Gros plans de tissu** (pour le zoom et la transition).
- **Photo de la fondatrice** + sa citation.
- Décor souhaité : studio neutre / **jardin** / rue / intérieur.

### E. Direction artistique
- Palette de couleurs (vives, pastel, terreuses…).
- 1 à 3 **références** (liens de sites/comptes qu'il aime) — idéalement une **vidéo ou capture**.
- Ambiance en 3 mots (ex : « élégant, aéré, lumineux »).

### F. Boutique physique & logistique
- Adresse, horaires, lien Google Maps.
- Délais de livraison + zones.
- Moyens de paiement (à la livraison, mobile money, carte…).

### G. Technique / admin
- Mot de passe souhaité pour l'espace admin.
- Nom de domaine prévu (si déjà réservé).
- Mentions légales / politique de retour (si disponibles).

---

## 3) CE QU'IL FAUT SAVOIR SUR LES IMAGES
- **Si le client fournit** de vraies photos : on les garde telles quelles (jamais retoucher
  couleurs/motifs), juste détourer et alléger.
- **Si on génère** : prévoir **quelques minutes par tenue** (la génération d'images est limitée
  en cadence). On peut livrer par vagues (3 tenues d'abord, puis le reste).
- Format idéal fourni : images verticales **2:3 ou 9:16**, fond uni pour un détourage propre.

---

## 4) RÉSUMÉ ULTRA-COURT (si le client est pressé)
> « Boutique mode [marque], [pays], prix en [devise], commande WhatsApp [numéro].
> Style [boubous colorés], décor [jardin]. 7 sections : Ouverture, Défilé, Nouveautés (vidéos),
> Collection (filtres couleur), Accorder, Fiche produit, Showroom. Panier→WhatsApp, admin protégé,
> rapide sur mobile. [Photos fournies / à générer.] Montre le Défilé avec 3 tenues d'abord. »
