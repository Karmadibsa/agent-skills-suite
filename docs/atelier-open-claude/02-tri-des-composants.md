# Tri des composants : « match ou non »

Statut : page en service. But : décider vite quels composants entrent dans la bibliothèque, qu'ils viennent de shadcn, de la suite de skills (80 fiches au moment de ce tri) ou d'ailleurs.

## Le principe

Une page qui montre un composant à la fois, avec sa démo. Tu réponds en un clic :

- **Oui** : il entre dans la bibliothèque.
- **Mitigé, à adapter** : bonne idée, mais à retravailler (style, accessibilité, version sans React).
- **Non** : il sort, ou n'entre pas.

Une note facultative permet de dire quoi adapter. Les critères qui guident le choix : utile sur au moins deux projets, pas en double, accessible, utilisable sans React, pas du « déjà vu ».

## Les sources à trier

| Source | Nombre | Remarque |
| --- | --- | --- |
| Suite de skills (`catalogue.jsonl`) | 80 | Surtout interactions et graphiques ; aucun hero, aucun footer |
| shadcn/ui officiel | 65 | Briques de base (bouton, dialogue, onglets…), React + Tailwind. Pas de heroes ni de footers |
| Registres shadcn de la communauté | 617 visibles (673 au total), environ 211 000 éléments | On trie d'abord les **registres** (« à explorer » ou non), pas leurs composants un par un |
| Tes projets existants | à repérer | Navigations, footers et heroes déjà faits, à récupérer plutôt que refaire |

Relevé du 2026-12-18 depuis `ui.shadcn.com/r/index.json` et `ui.shadcn.com/r/registries.json` (copies dans `tri/sources/`).

## Utiliser la page

Double-clic sur `tri/lancer.bat` (il faut Python, déjà installé). La page s'ouvre dans le navigateur.

- Touches : `1` oui, `2` mitigé, `3` non, flèches pour naviguer.
- Chaque choix est enregistré automatiquement dans `tri/decisions.json` (et dans le navigateur). **Exporter** reste disponible comme copie de secours.
- Après une mise à jour du catalogue de la suite : `python build.py` dans `tri/`.

## Ce qui sort du tri

- Une **bibliothèque nettoyée** : moins de briques, mais toutes utiles et soignées.
- Une **liste de briques manquantes** à créer (notamment navigations, heroes, footers).
- Une **liste de briques à adapter**, chacune devenant une tâche pour un agent.

## Questions ouvertes

- Faut-il une note de style par brique (sobre, éditorial, ludique, rustique, technique) pour que l'orchestrateur choisisse selon le brief ? Proposition : oui, tag ajouté pendant le tri.
- shadcn propose aussi un format de « registre » qui permet `npx shadcn add <adresse>`. À évaluer pour distribuer tes propres briques (à vérifier : fonctionnement hors projets React).

## Bilan du premier tri (2026-12-18)

| Source | Oui | Mitigé | Non |
| --- | --- | --- | --- |
| Suite de skills (80) | 62 | 16 | 2 (mini-courbe dans la phrase, simulateur à curseur) |
| shadcn officiel (65) | 29 | 36 | 0 |

Constats :
- shadcn est souvent hors sujet : ce sont surtout des **éléments de base** (bouton, champ, libellé, case à cocher). Ils relèvent du socle du design system (tokens et styles de base), pas du catalogue de composants.
- « Mitigé » a servi à deux choses : « à adapter » et « pas pertinent pour nous ». À distinguer lors d'une prochaine passe.
- Les registres shadcn sont retirés de la page : ce sont des bibliothèques de code, alors qu'on cherche des **principes et des noms**.

## Références pour les noms et les principes (plutôt que le code)

| Référence | Utile pour |
| --- | --- |
| [The Component Gallery](https://component.gallery) | Le nom d'un composant et ses synonymes, comparés sur des dizaines de design systems (GOV.UK, W3C…) |
| [navbar.gallery](https://www.navbar.gallery) | Navigations classées par style (e-commerce, grille, dégradé…) |
| [Open UI](https://open-ui.org) | Le nom standard des composants et de leurs parties (recherche W3C) |
| [DSFR](https://www.systeme-de-design.gouv.fr) et [GOV.UK Design System](https://design-system.service.gov.uk) | Composants sobres, très accessibles, avec des noms et des règles d'usage clairs |
| Material Design 3, Apple Human Interface Guidelines | Noms et règles d'usage des patterns d'interface mobiles et web |
| Galeries de landing pages (Land-book, Godly, Lapa Ninja) | Heroes, footers et compositions de sections réelles |

## Tri des références (2026-12-18)

52 types « indispensables », 8 « utiles parfois » (accordéon, carrousel, sélecteur de couleur, image, citation, éditeur de texte riche, lien d'évitement, curseur), aucun « pas pertinent ».

Remarque : le **lien d'évitement** (skip link) est exigé par l'accessibilité (WCAG 2.4.1, RGAA 12.7) sur tout site avec une navigation répétée. Il passe dans le socle, donc indispensable de fait.

### Ce que le tri révèle : la bibliothèque a trois étages

| Étage | Contenu | État dans la suite |
| --- | --- | --- |
| **1. Socle** (éléments de base) | Bouton, lien, titre, champ texte, zone de texte, case à cocher, bouton radio, liste déroulante, combobox, interrupteur, libellé, groupe de champs, formulaire, téléversement, icône, badge, avatar, séparateur, infobulle, popover, modale, menu déroulant, alerte, indicateur de chargement, texte masqué visuellement, lien d'évitement | **Manquant** : à construire une fois, en tokens et styles de base, adaptables à chaque charte |
| **2. Sections de site** | En-tête, navigation, hero, footer, fil d'Ariane, pagination, carte, liste, pile, recherche, notation, vidéo, arborescence | **Presque manquant** : seuls l'en-tête qui se cache et quelques navigations existent ; ni hero ni footer |
| **3. Composants expressifs** | Les 80 de la suite (62 oui, 16 mitigés, 2 non) | **Existant** |

Priorité de construction : le socle (étage 1), puis les sections (étage 2) en plusieurs variantes de style. L'étage 3 est déjà là.
