# Les portes : on n'avance pas tant que ce n'est pas vert

Statut : proposition. Une **porte** est un point de passage avec une checklist commune à tous les projets. Tant qu'un point bloquant n'est pas vert, on ne passe pas à l'étape suivante, que ce soit un agent ou toi.

## Règles communes

- **Trois types de points :**
  - **[Auto]** : vérifié par un script, sans discussion possible ;
  - **[Relecture]** : vérifié par Claude, qui cite la preuve (fichier, ligne, capture) ;
  - **[Axel]** : demande ton œil ou ta décision.
- **Bloquant par défaut.** Un point non bloquant est marqué *(conseillé)*.
- **Dérogation** : seulement par toi, écrite dans `PORTES.md` du projet avec la raison et la date. Exemple : « Portfolio photo : EcoIndex B accepté, les images sont le contenu ». Sans dérogation écrite, la porte reste fermée.
- **Même grille pour un projet neuf et pour une reprise** : l'audit de reprise remplit simplement les portes avec l'état actuel.
- **Chaque porte a son vérificateur** : une IA spécialisée, distincte de celle qui a fait le travail, en lecture seule, qui ne met aucun point en vert sans preuve. Détail dans `07-verificateurs.md`.
- **Une seule commande** : `npm run porte -- <nom>` lance tous les points [Auto], liste les points [Relecture] et [Axel] restants, et enregistre l'état dans `.portes/<nom>.json`. La CI refuse la mise en ligne si la porte « Mise en ligne » n'est pas verte. *(À construire dans le kit de départ.)*

## Les portes

### Porte 0 — Reprise d'un projet existant
Uniquement quand on reprend un projet. Détail du parcours dans `06-reprise-projet.md`.
- [Auto] Le projet s'installe et se construit avec les commandes documentées, ou l'écart est noté.
- [Auto] Mesures de départ : Lighthouse, EcoIndex, contrôle des mentions légales, tests existants.
- [Relecture] Audit en lecture seule (skill `full-project-audit`) : constats classés de P0 à P3, chacun avec sa preuve.
- [Relecture] État de chaque porte ci-dessous : ce qui est déjà vert, ce qui ne l'est pas.
- [Axel] Tu valides le périmètre : ce qu'on corrige, ce qu'on garde, ce qu'on refait.

### Porte 1 — Cahier des charges clair
Aucune ligne de code tant que cette porte n'est pas verte.
- [Auto] `site.config.json` complet : nom, URL, éditeur, hébergeur, contact, données collectées. Aucun champ vide ni texte fictif (« Lorem », « XXX », « à définir »).
- [Relecture] Objectif du site en une phrase, et public visé.
- [Relecture] Liste des pages et, pour chacune, ce qu'on doit pouvoir y faire.
- [Relecture] Périmètre écrit : ce qui est dedans, ce qui est **hors** périmètre.
- [Relecture] Critères d'acceptation vérifiables pour chaque fonctionnalité (« le visiteur peut réserver en moins de 3 étapes », pas « réservation simple »).
- [Relecture] Données personnelles : lesquelles, pourquoi, combien de temps. Outils tiers (mesure d'audience, cartes, vidéos, paiement) listés.
- [Relecture] **Direction artistique propre au site** : charte écrite (palette, typographies, formes, ton, matière), justifiée par le public et le métier. Une direction de la suite peut servir de point de départ, jamais de résultat final.
- [Relecture] Briques de la bibliothèque retenues, et ce qui sera adapté à la charte du site.
- [Relecture] Contraintes : budget d'hébergement, délai, contenus fournis ou à produire.
- [Relecture] **Aucune question ouverte.** Toute incertitude devient une question posée, pas une supposition.
- [Axel] Tu valides le cahier des charges.

### Porte 2 — Découpage en lots prêt
- [Auto] `tasks.md` généré par Spec Kit, une issue GitHub par lot.
- [Relecture] Chaque lot a un objectif, la liste des fichiers concernés, ses critères de réussite et ses dépendances.
- [Relecture] Les lots parallèles (`[P]`) ne touchent pas les mêmes fichiers.
- [Relecture] Aucune tâche trop grosse pour un petit modèle : si elle ne tient pas en quelques fichiers, on la recoupe.

### Porte 3 — Fin de lot (« une tâche est finie quand… »)
Après chaque lot, avant de passer au suivant.
- [Auto] `npm run verify` vert : tests, lint, build.
- [Auto] Aucune erreur dans la console du navigateur sur les pages touchées.
- [Auto] Aucun secret dans le code (clé, mot de passe, jeton).
- [Relecture] Tests ajoutés pour ce qui a été construit.
- [Relecture] Le diff correspond au lot, rien de plus. Commits selon la nomenclature.
- [Relecture] Les critères de réussite du lot sont cochés, preuve à l'appui.

### Porte 4 — Prévisualisation
- [Auto] Build de production réussi, prévisualisation Netlify en ligne (URL privée).
- [Auto] Toutes les pages du cahier des charges répondent, aucun lien cassé.
- [Axel] Tu regardes la prévisualisation sur ordinateur et sur téléphone.

### Porte 5 — Mise en ligne
La plus stricte. Mesures sur chaque page principale, profil **mobile**, médiane de 3 passages (les scores varient d'un passage à l'autre).

**Performance et sobriété**
- [Auto] Lighthouse **Performance ≥ 95**.
- [Auto] Lighthouse **Accessibilité = 100**, **Bonnes pratiques = 100**, **SEO = 100**.
- [Auto] **EcoIndex A** (score supérieur à 80).
- [Auto] Images aux bons formats et dimensions, polices limitées, pas de script inutile *(conseillé : poids de page < 1 Mo)*.

**Accessibilité** : Lighthouse à 100 ne détecte qu'une partie des problèmes, d'où les vérifications à la main.
- [Auto] Contrastes conformes dans toutes les couleurs du site.
- [Relecture] Parcours complet au clavier : lien d'évitement, menu, formulaires, modales ; focus toujours visible.
- [Relecture] Zoom à 200 % sans perte de contenu ; aucun débordement à 320 px de large.
- [Relecture] Titres dans l'ordre, textes alternatifs pertinents, formulaires avec libellés et erreurs claires.
- [Relecture] Déclaration d'accessibilité présente si elle est obligatoire.

**Mentions légales et données**
- [Auto] Pages mentions légales, confidentialité et, si besoin, cookies, présentes et liées depuis le pied de page de toutes les pages.
- [Auto] Contenu rempli depuis `site.config.json`, aucun champ manquant ni texte fictif.
- [Auto] Aucun traceur ni cookie non essentiel déposé avant le consentement (vérifié sur les requêtes réseau).
- [Relecture] Bandeau de consentement conforme si des traceurs existent (refuser aussi simple qu'accepter).
- [Relecture] Chaque formulaire indique à quoi servent les données.
- [Axel] Pour une vente en ligne (CGV, rétractation), un professionnel du droit relit. Le contrôle automatique ne remplace pas un avocat.

**Identité visuelle**
- [Auto] Le site charge ses propres réglages de style (`site.tokens.css`) : ils diffèrent des directions de la suite.
- [Relecture] Le rendu est fidèle à la charte validée en porte 1, sur toutes les pages, ordinateur et téléphone.
- [Relecture] Aucun aspect générique : le site ne pourrait pas être confondu avec un autre projet.

**Contenu**
- [Auto] Aucun texte fictif (« Lorem », « XXX », « à définir »), aucun lien vide.
- [Relecture] Aucune fausse preuve : faux avis, faux chiffres, faux logos clients.

**Technique**
- [Auto] HTTPS, en-têtes de sécurité, page 404, `robots.txt`, `sitemap.xml`, balises de partage (Open Graph).
- [Relecture] Plan de retour arrière écrit : comment revenir à la version précédente.

**Décision**
- [Axel] Tu dis oui. Rien ne part en production sans ce oui.

### Porte 6 — Après la mise en ligne
- [Auto] Vérification rapide en production : pages principales, formulaires, HTTPS.
- [Auto] Lighthouse et EcoIndex relancés sur la vraie URL, résultats archivés dans `.portes/`.

## Où vivent les checklists

- **Dans la suite** : un fichier par porte (`checklists/porte-1-cahier-des-charges.md`, etc.). C'est la source unique, la même pour tous les projets.
- **Dans le kit de départ** : le script `porte` qui lit ces fichiers et lance les points [Auto].
- **Dans chaque projet** : `PORTES.md` (état et dérogations) et `.portes/` (résultats des mesures).

## Ce qui existe déjà dans la suite

- `full-project-audit` (audit P0–P3) et `start-here/references/reprise-audit-refonte.md` : base de la porte 0.
- `legal-compliance/references/04-mise-en-oeuvre-verification.md` (liste avant mise en ligne) : base du volet juridique de la porte 5.
- `release-deployment/references/00-builds-semver-ci-rollback.md` (grille de validation, retour arrière) : base du volet technique de la porte 5.
- `qa-perf-observability` : Lighthouse CI, sobriété.

Ces listes sont aujourd'hui dispersées dans plusieurs skills. Les portes les rassemblent en un seul endroit, avec des seuils chiffrés et un statut bloquant.

Seuils EcoIndex vérifiés dans le code de référence (`cnumr/ecoindex_js`) : A au-dessus de 80, B de 71 à 80, C de 56 à 70. Mesure dans Lighthouse possible avec `lighthouse-plugin-ecoindex` (cnumr, mis à jour en septembre 2026).
