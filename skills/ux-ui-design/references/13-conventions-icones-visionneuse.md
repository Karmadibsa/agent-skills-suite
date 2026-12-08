# 13 — Conventions d'icônes et visionneuse photo

Statut : référentiel UX/UI · Skill : ux-ui-design · Origine : Retour terrain LunAndRun, novembre 2026, recoupé avec NN/g et WAI-ARIA APG.

## 0. Des icônes SVG d'une seule bibliothèque, jamais d'emoji [N3]

- Choisir **une** bibliothèque d'icônes au début du projet et s'y tenir : par exemple Lucide (licence ISC), Heroicons (MIT), Phosphor (MIT), Tabler (MIT) ou Keyline Icons (`https://keylineicons.com`, `@keylineicons`, 2 429 icônes SVG gratuites). Vérifier la licence avant de l'embarquer.
- Intégrer les icônes en SVG (dans le code ou via un sprite local), sans police d'icônes ni appel réseau ; couleur par `currentColor`, épaisseur de trait égale à celle du texte voisin, taille de 16 à 24 px dans l'interface.
- **Aucun emoji ni symbole typographique (✓, ✕, ▶, ⚠) en guise d'icône** : rendu différent selon le système, couleur et taille non maîtrisées, nom lu à voix haute par les lecteurs d'écran.
- Icône décorative à côté d'un texte : `aria-hidden="true"`. Icône seule : `aria-label` sur le bouton (voir section 1).
- Les emojis restent possibles comme **contenu** (messages ou réactions des utilisateurs).

| Critère de recette | Méthode |
| --- | --- |
| Aucun emoji ni symbole utilisé comme icône dans l'interface | Recherche des plages Unicode emoji et des symboles dans le code |
| Toutes les icônes viennent de la même bibliothèque | Inspection |

## 1. Table de conventions d'icônes, à fixer en début de projet

Une icône n'est comprise sans texte que si elle est quasi universelle (NN/g, *Icon Usability*) [N3]. Fixer cette table une fois pour tout le projet, puis l'appliquer partout de la même façon.

| Action | Icône | Icône seule acceptable ? |
| --- | --- | --- |
| Fermer | Croix | Oui |
| Supprimer | Poubelle | Oui, avec confirmation ou annulation possible |
| Modifier | Stylo | Oui |
| Précédent, suivant | Chevrons | Oui |
| Télécharger | Flèche vers le bas sur un trait | Oui |
| Rechercher | Loupe | Oui |
| Dupliquer | Deux feuilles | Avec libellé, sauf convention du projet (profil) |
| Partager | Icône partager de la plateforme | Avec libellé, sauf convention du projet |
| Se déconnecter | Porte ou flèche sortante | Avec libellé, sauf convention du projet |

Règles :

- Toute icône seule a un `aria-label`, un nom visible au survol et au focus, et une cible d'au moins 24 px (44 px recommandé au toucher) [N1].
- L'action principale de l'écran garde toujours un mot.
- Une préférence du propriétaire pour davantage d'icônes seules s'écrit dans le profil projet (`Conventions d'interface`), pas comme règle générale [N5].

## 2. Visionneuse photo (lightbox)

- Photo affichée au plus grand possible, sur un fond sombre (éventuellement flouté) qui la fait ressortir.
- Navigation en icônes (précédent, suivant), balayage au doigt, croix de fermeture toujours visible.
- Aucune action secondaire dans la visionneuse (signaler, demander un retrait) : elles restent sur la page.
- Accessibilité : focus piégé dans la visionneuse puis rendu à l'élément d'origine, Échap ferme, flèches gauche et droite naviguent, texte alternatif de chaque photo annoncé [N1, WAI-ARIA APG dialog].

| Critère de recette | Méthode |
| --- | --- |
| Échap, flèches et focus fonctionnent | Test au clavier seul |
| Balayage au doigt | Test sur téléphone réel ou émulé |
| Pas d'action secondaire dans la visionneuse | Inspection |
