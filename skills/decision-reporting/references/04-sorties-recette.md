# 04 — Sorties et recette

Statut : référentiel Rapports pour décideurs · Skill : decision-reporting. Sources au §6.

## 1. Choisir la sortie

| Le document sera… | Sortie | Outil |
| --- | --- | --- |
| Imprimé, joint en PDF, projeté en réunion | Page HTML A4 puis PDF | `assets/one-pager.html` |
| Annoté ou modifié par le décideur ou ses équipes | Word (.docx) | Modèle Word avec styles de titres ; mêmes rubriques que la fiche `01` |
| Lu sur téléphone | HTML (le gabarit passe en une colonne sous 840 px) ou PDF d'une page | `assets/one-pager.html` |
| Accompagné d'une présentation | Les deux, depuis le même bloc de données | `assets/one-pager.html` + `presentation-html` |

Un rapport long (audit, rapport de projet) garde sa version complète ; la page pour décideur s'ajoute **en tête** ou à côté, elle ne la remplace pas.

## 2. Le gabarit `assets/one-pager.html`

Un fichier unique, sans dépendance ni requête réseau, qui contient un exemple de mémo de décision (données fictives) :

- **Bloc `DATA`** en bas du fichier : chaque nombre une seule fois, avec `status` (observé, simulé, supposé, à confirmer) et `source`. Dans le texte, `<span data-n="clé"></span>` insère le nombre, sa fourchette et son abréviation de statut (O, S, H). Le tableau des options, le graphique de fourchettes et la ligne « Sources » du pied de page sont générés depuis `DATA` [N4, une seule source].
- **Liste noire** dans `DATA.forbidden` : remplacer la base par celle de la fiche lecteur (fiche `00` §2).
- **Garde-fous à l'écran** (barre du haut, masquée à l'impression) : dépassement de la page A4 (hauteur naturelle mesurée, 3 mm de marge de sécurité), mot de la liste noire, chiffre sans statut ou sans source, clé inconnue. `window.onePagerAudit()` renvoie les mêmes informations pour un script.
- **Clair et sombre** : suit le réglage du système, bouton pour forcer l'un ou l'autre. **L'impression est toujours claire** (encre et papier).
- **Impression** : `@page { size: A4; margin: 0 }`, marges intérieures dans la page. Dans la boîte d'impression : format A4, marges « aucune », graphiques d'arrière-plan cochés (pour le fond du bloc de décision ; le document reste lisible sans).
- **Graphique** : barres de fourchette d'après `ux-dataviz-admin/references/10-graphiques-decisionnels.md` §2 (axe commun à zéro, scénario central marqué, valeurs écrites, `aria-label` complet).

Pour un autre format (note de synthèse, rapport d'avancement), garder la structure (en-tête, titre-assertion, bloc de décision ou d'alertes, corps, pied de page de statuts et sources) et remplacer les sections. Le bloc de décision reste le seul fond coloré de la page.

## 3. Word, PDF et cohérence avec la présentation

- **PDF** : imprimer le gabarit depuis Chrome ou Edge, ou le produire par script (`page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true })`, voir `assets/recette-impression.cjs`). Vérifier qu'il fait une page.
- **Word** : styles « Titre 1 » et « Titre 2 » pour les titres-assertions (le volet de navigation affiche alors la pyramide), tableau des options en vrai tableau (pas d'image), bloc de décision en tableau d'une cellule ombrée. Les nombres viennent du tableur source, pas d'une recopie.
- **Avec une présentation** (`presentation-html`) : même titre-assertion pour la diapo de décision et le mémo, même décision demandée (qui, quoi, quand, coût, critère d'arrêt), mêmes nombres tirés du même bloc de données, même liste noire (`DECK.forbidden` = `DATA.forbidden`). Le mémo se distribue avant ou après la séance ; il n'est pas projeté [N5].

## 4. Recette

Chaque ligne est rendue avec son statut (Exécuté, Lu dans le code, Simulé, Non fait) et sa preuve.

| # | Contrôle | Méthode | Statut attendu |
| --- | --- | --- | --- |
| R1 | **Test des 30 secondes** : un lecteur trouve la décision, son coût, l'échéance | Fiche `00` §6, avec un lecteur réel ; sinon lecture « titre + bloc de décision + premières phrases » | Exécuté avec un lecteur ; Simulé sinon, à signaler |
| R2 | Le bloc « Décision demandée » contient qui, quoi, quand, coût, statu quo et critère d'arrêt | Lecture | Lu |
| R3 | Les titres lus seuls forment un raisonnement complet | Lecture des seuls titres | Lu |
| R4 | Aucun mot de la liste noire sans définition | Barre d'audit du gabarit ou recherche dans le texte | Exécuté |
| R5 | Aucun remplissage de la fiche `03` §4 | Relecture | Lu |
| R6 | Chaque chiffre a son statut et sa source ; aucun « à confirmer » restant | Barre d'audit, ou relecture ligne à ligne pour Word | Exécuté |
| R7 | Les nombres du titre, du bloc, du tableau, du graphique et de la présentation sont identiques | Une seule source (`DATA`) ; sinon recherche de chaque nombre | Exécuté ou Lu |
| R8 | Le document tient sur une page A4 | Script de recette (PDF d'une page) | Exécuté |
| R9 | L'impression est claire et lisible en noir et blanc, même si l'écran est en sombre | Script de recette (fond de page blanc en impression), capture | Exécuté |
| R10 | Aucune erreur console, aucune requête réseau | Script de recette | Exécuté |
| R11 | Les statuts vert / orange / rouge sont écrits en mots (rapport d'avancement) | Lecture | Lu |

### Script de recette d'impression

`assets/recette-impression.cjs` utilise Playwright avec Chrome installé (`channel: 'chrome'`) :

```bash
node assets/recette-impression.cjs chemin/one-pager.html dossier-sortie [chemin/node_modules/playwright]
```

Il ouvre la page en clair puis en sombre, lit `window.onePagerAudit()`, passe en média « print », produit un PDF A4 par thème et compte ses pages, vérifie que le fond imprimé est blanc, relève les erreurs console et les requêtes réseau, puis ajoute volontairement du contenu pour vérifier qu'un débordement est bien détecté (PDF de deux pages, audit en échec). Il écrit les captures et les PDF dans le dossier de sortie et termine par `RECETTE OK` (code 0) ou `RECETTE EN ÉCHEC` (code 1).

Ce que le script ne couvre pas : la lecture humaine (R1, R3, R5), le rendu de l'imprimante réelle (marges matérielles), la version Word. Les écrire en « Non fait » ou « Simulé » s'ils ne sont pas faits autrement.

## 5. Compte rendu de livraison

```markdown
Document : [titre] · Format : [mémo / note / rapport d'avancement / version direction] · Sortie : [HTML, PDF, Word]
Lecteur : [fiche lecteur en une ligne] · Liste noire : [mots]
Recette : R1 [statut, preuve] … R11 [statut, preuve]
Fiches lues : [seulement celles réellement lues]
Reste à faire : [lignes Non fait ou Simulé, avec ce qu'il faut pour les faire]
```

## 6. Sources

- W3C (2018, brouillon de travail). *CSS Paged Media Module Level 3* (règle `@page`, propriété `size`).
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*, critère 1.4.1 « Utilisation de la couleur ».
- Playwright, documentation `page.pdf()` et `page.emulateMedia()`, playwright.dev.
- Recette des présentations : `presentation-html/references/03-technique-verification.md`.
