# 01 — Grille d'excellence maison (revue positive)

À charger à chaque revue `design-excellence-review` (issues #70 et #80). Objectif : vérifier positivement ce qui rend une interface remarquable, au-delà de l'absence de défauts techniques.

## 1. Socle interne obligatoire (8 principes Apple HIG transposés)

Décision interne obligatoire de la suite [N5] pour **toutes les plateformes**, sans imposer le style graphique Apple. En cas de tension, [N1] (accessibilité WCAG 2.2, vie privée, sécurité) prime toujours.

| ID | Principe | Question d'audit | Preuve attendue | Écart type |
| --- | --- | --- | --- | --- |
| DER-01 | **Purpose** (Finalité) | Chaque zone sert-elle la tâche n° 1 du mode de surface ? | L'action principale est visible et nommée ; zéro bloc décoratif | Section « vitrine » générique dans un outil `opérer` |
| DER-02 | **Agency** (Maîtrise) | L'utilisateur contrôle-t-il l'action, l'annulation et les automatismes ? | Annulation/retour, confirmation des actions destructives, contrôle des sorties IA | Action irréversible directe ou auto-déclenchée sans consentement |
| DER-03 | **Responsibility** (Responsabilité) | Vie privée, honnêteté et sécurité sont-elles visibles ? | Aucune donnée inventée (S13), zéro fausse urgence, minimisation des saisies | Chiffres/avis factices, dark pattern, traceurs sans motif |
| DER-04 | **Familiarity** (Familiarité) | Les commandes et repères suivent-ils les conventions du support ? | Raccourcis et contrôles standard reconnaissables sans mode d'emploi | Contrôle standard réinventé qui ralentit l'usage |
| DER-05 | **Flexibility** (Flexibilité) | L'interface tient-elle de 320 à 1920 px, au clavier, et en mouvement réduit ? | Capture 375/1440, Tab/Esc fonctionnels, `prefers-reduced-motion` | Débordement mobile, piège clavier ou animation forcée |
| DER-06 | **Simplicity** (Simplicité) | L'essentiel est-il dégagé sans cacher le nécessaire ? | Parcours principal direct, détails secondaires à la demande | Minimalisme vide qui masque les actions utiles |
| DER-07 | **Craft** (Soin) | Alignements, micro-typo, états limites et tokens sont-ils finis ? | États vide/chargement/erreur complets, contraste ≥ 4,5:1, tokens cohérents | Démo parfaite sur cas idéal qui casse sur libellé long |
| DER-08 | **Delight** (Juste plaisir) | La satisfaction vient-elle d'une réponse juste plutôt que d'effets gratuits ? | Transitions courtes ≤ 300 ms, détail tiré du métier, zéro confetti inutile | Animations lentes ou effets visuels sur tâche urgente |

## 2. Axes complémentaires (identité, originalité et 9 piliers)

- **Identité et anti-uniformisation [ORI-01]** : test du logo caché — en masquant le nom et le logo, reconnaît-on le produit ? Sur une nouvelle DA, `docs/da/planches.html` existe-t-il [MB-01] avec 3 architectures réellement distinctes ?
- **Cohérence au mode de surface** : `persuader` / `exposer` osent une vraie singularité ; `opérer` / `lire` privilégient densité utile, précision et calme.
- **Évaluation positive** : relever explicitement ce qui est déjà réussi (pour ne pas casser ce qui fonctionne lors des retouches).

## 2b. Trois tests visuels éliminatoires sur captures (`1440×900` et `375×812`)

Réussir `code_check.mjs`, `slop_check.mjs` et l'absence de débordement mobile ne suffit **jamais** à accorder le verdict `Solide`. Sur les captures réelles ouvertes à l'œil, vérifier obligatoirement :

1. **Test du flou (silhouette non générique)** : en réduisant la capture à 25 % ou en plissant les yeux, la composition échappe-t-elle au squelette `[H1 + 2 CTA | boîte] + 3 colonnes` (`S28`) — et, sur `planches.html`, les 3 pistes ont-elles 3 silhouettes franchement différentes ?
2. **Test du vrai objet (anti-platitude stérile `S29`)** : le premier écran met-il en scène un artefact tangible (interface ou composant manipulable, vraie capture comparée, visuel métier) avec matière et hiérarchie typographique réelle, plutôt que des boîtes de texte bordées ?
3. **Test de référence réelle (niveau studio)** : comparée aux meilleures références du secteur (`[ORI-01]`, sans copie), la page tient-elle sur la typographie d'affichage, la profondeur maîtrisée, le contraste et le repli mobile `375 px` ?

Tout échec sur l'un de ces 3 tests (ou absence de captures en présence d'un navigateur utilisable) interdit le verdict `Solide` et impose une itération visuelle.

## 3. Format de sortie et couverture obligatoire

1. **Synthèse** : verdict (`Solide`, `Prometteur avec écarts`, `À reprendre`), mode de surface, périmètre inspecté.
2. **Table DER-01..DER-08 + ORI-01 + 3 tests visuels** : une ligne par principe (`Conforme`, `Écart`, `Non applicable motivé`, `Non fait`) avec la preuve exacte (`fichier:ligne`, capture ou sortie d'outil).
3. **Plans ciblés** : au plus 5 priorités ordonnées P0–P3 (renvoyer vers `ux-ui-design` ou `ux-art-direction` pour exécution).
4. **Reste à faire / Limites** : tout point non testé en navigateur réel ou non cliqué est explicitement listé `Non fait`.
