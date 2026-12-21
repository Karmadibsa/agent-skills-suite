# Checklist 03 — Accessibilité (WCAG 2.2 AA / RGAA 4)

Statut : proposition, rédigée le 2026-12-19 pour les portes **3 (fin de lot)**, **4 (prévisualisation)** et **5 (mise en ligne)** décrites dans `05-portes-et-checklists.md`. Vérificateur : le spécialiste « Accessibilité » de `07-verificateurs.md` (lecture seule, pas de vert sans preuve, « non vérifiable » compte comme rouge).

## 0. Lire d'abord

**Lighthouse Accessibilité = 100 ne prouve pas que le site est accessible.** Lighthouse (moteur axe-core) ne teste qu'une partie des critères ; la fiche `qa-perf-observability/references/01` de la suite cite environ 50 à 57 % des problèmes courants détectables automatiquement (étude Deque, chiffre repris de la suite, non revérifié ici). Un score de 100 veut seulement dire « aucune des règles automatiques n'a échoué sur la page testée ». Il ne dit rien de : l'ordre de tabulation, la pertinence d'un texte alternatif, la clarté d'un message d'erreur, un piège au clavier, le comportement au zoom, ce qu'annonce un lecteur d'écran. D'où la section 4 (tests manuels), qui est **bloquante**.

**Légende** : `[Auto]` script sans discussion · `[Relecture]` Claude, avec preuve (fichier:ligne, capture, trace) · `[Responsable]` ton œil ou ta décision. **Bloquant** par défaut ; *(conseillé)* sinon. « Réf. » = critère WCAG 2.2 (SC) et, entre crochets, critère RGAA 4.1.2 correspondant **quand je suis sûr de la correspondance** ; les numéros RGAA sont à confirmer dans le PDF officiel avant de les écrire dans une déclaration (voir §7).

**Cible retenue** : WCAG 2.2 niveau AA, plus exigeant que le RGAA 4.1.2 (qui s'appuie sur WCAG 2.1 A/AA, voir §6). Les critères propres à WCAG 2.2 sont marqués « (2.2 seul) » : ils n'ont pas d'équivalent RGAA aujourd'hui, mais restent bloquants chez nous.

**Quand** : G3 = chaque lot qui touche l'interface · G4 = prévisualisation · G5 = mise en ligne (toutes les pages principales + un échantillon de parcours complets). Colonne « Porte » ci-dessous.

---

## 1. Mesures automatiques (base, jamais suffisante)

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| A1 | [Auto] | G5 | Lighthouse Accessibilité | = 100 sur chaque page principale, profil mobile, médiane de 3 passages | Rapports `.portes/` | — |
| A2 | [Auto] | G3, G5 | axe-core sur chaque page **et chaque état** (modale ouverte, menu ouvert, erreurs de formulaire affichées, bandeau de consentement) | 0 violation `critical`/`serious` ; idéalement 0 violation tout court | Sortie `@axe-core/playwright`, test E2E qui échoue le build | WCAG A/AA divers |
| A3 | [Auto] | G3, G5 | Contrastes texte | ≥ 4,5:1 (texte normal), ≥ 3:1 (grand texte ≥ 24 px, ou ≥ 18,66 px gras), mesurés sur le fond **réellement rendu**, états hover / focus / active / disabled / sélection / erreur inclus | Script de contraste sur `site.tokens.css` + relevé navigateur | 1.4.3 [3.2] |
| A4 | [Auto] | G3, G5 | Contrastes composants et focus | Bordures de champs, icônes porteuses de sens, anneau de focus, état actif/coché : ≥ 3:1 contre les couleurs adjacentes | Idem | 1.4.11 [3.3] |
| A5 | [Auto] | G3, G5 | Langue du document | `<html lang>` présent et valide ; `lang` sur tout passage dans une autre langue | Grep / axe | 3.1.1, 3.1.2 [8.3, 8.7] |
| A6 | [Auto] | G3, G5 | Titre de page | `<title>` unique, non vide et pertinent sur chaque page | Script sur le build | 2.4.2 [8.5] |
| A7 | [Auto] | G3, G5 | Zoom non bloqué | Pas de `user-scalable=no` ni `maximum-scale=1` dans le viewport | Grep des gabarits | 1.4.4 |
| A8 | [Auto] | G3, G5 | Focus jamais supprimé | Aucun `outline: none`/`0` sans remplacement visible (`:focus-visible` défini) | Grep CSS | 2.4.7 [10.7] |
| A9 | [Auto] | G3, G5 | Tailles en unités relatives | Pas de `font-size` en px pour le texte courant ; corps ≥ 1rem ; aucune déclaration < 0,75rem | Lint CSS (règle de la fiche suite 04 §2.1) | 1.4.4, 1.4.12 [10.4] |
| A10 | [Auto] | G5 | Bloc `prefers-reduced-motion` présent | Toute animation/transition non essentielle est neutralisée sous `prefers-reduced-motion: reduce` | Grep + test Playwright `emulateMedia({ reducedMotion: 'reduce' })` (voir M6) | 2.3.3 (AAA, exigence interne), 2.2.2 |
| A11 | [Auto] | G3, G5 | Tests E2E accessibles | Sélecteurs par rôle/libellé (`getByRole`, `getByLabel`) ; aucun sélecteur CSS/XPath fragile ; si le test ne trouve pas l'élément par son nom accessible, c'est un défaut | Revue des tests | 4.1.2 |
| A12 | [Auto] | G5 | Viewports | Suite E2E critique passée à 375×812 et 1440×900 (Chromium + Firefox) | Rapport Playwright | 1.4.10 |
| A13 | [Auto] | G5 | Pas d'erreur de balisage bloquante | HTML sans id dupliqué, sans imbrication invalide (note : WCAG 2.2 a supprimé 4.1.1 Parsing ; on garde le contrôle comme hygiène, RGAA 8.2 reste applicable) | Validateur HTML / axe `duplicate-id` | 4.1.2 [8.2] |
| A14 | [Auto] | G3, G5 | Alternatives textuelles présentes | Toute `<img>` a un `alt` (vide `alt=""` si décorative) ; tout `svg` informatif a un nom, tout `svg` décoratif `aria-hidden` | axe + grep | 1.1.1 [1.1] |
| A15 | [Auto] | G3, G5 | Libellés de champs | Tout champ a un nom accessible (`label` lié) ; `autocomplete` renseigné sur les champs d'identité/coordonnées | axe + grep | 1.3.5, 3.3.2, 4.1.2 [11.1] |
| A16 | [Auto] | G5 | Pas de contenu qui clignote ou défile seul | Aucun média ou animation auto > 5 s sans mécanisme pause/arrêt/masquage ; aucun flash > 3/s | Revue du DOM + relevé animations | 2.2.2, 2.3.1 [13.8] |

---

## 2. Relectures du code et du rendu (Claude, avec preuve)

### 2.1 Structure et sémantique

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| R1 | [Relecture] | G3, G5 | Titres hiérarchiques | Un seul `h1` par page ; pas de saut de niveau ; les titres décrivent le contenu (pas de titre choisi pour la taille) | Plan des titres extrait de chaque page | 1.3.1, 2.4.6 [9.1] |
| R2 | [Relecture] | G3, G5 | Repères (landmarks) | `header`, `nav` (nommé si plusieurs), `main` unique, `footer` ; pas de contenu hors repère | Arbre d'accessibilité / extrait HTML | 1.3.1, 2.4.1 |
| R3 | [Relecture] | G3, G5 | HTML natif d'abord | `button`, `a`, `input`, `select`, `dialog` utilisés pour ce qu'ils sont ; pas de `div`/`span` cliquable ; ARIA seulement quand le natif ne suffit pas | Revue du diff | 4.1.2 [7.1] |
| R4 | [Relecture] | G3, G5 | Noms accessibles | Chaque contrôle a un nom ; un bouton-icône a un nom textuel ; le nom accessible **contient** le texte visible | Arbre d'accessibilité | 2.5.3, 4.1.2 [6.1] |
| R5 | [Relecture] | G3, G5 | Liens | Intitulé compréhensible (hors « cliquez ici ») ; liens identiques → destination identique ; lien ouvrant un fichier ou une nouvelle fenêtre signalé | Liste des liens | 2.4.4 [6.1] |
| R6 | [Relecture] | G3, G5 | Pertinence des textes alternatifs | Alt qui dit la **fonction ou l'information**, pas « image de… » ; image-lien : alt = destination ; image de texte évitée ; décoratif = `alt=""` | Tableau image → alt, avec verdict | 1.1.1, 1.4.5 [1.2, 1.3] |
| R7 | [Relecture] | G3, G5 | Tableaux de données | `th` + `scope` ou en-têtes associés ; `caption` si utile ; pas de tableau de mise en page | Extrait HTML | 1.3.1 [5.x] |
| R8 | [Relecture] | G5 | Listes, citations, langues | Listes en `ul/ol`, pas en `br` ; abréviations et passages étrangers balisés si nécessaire | Extrait HTML | 1.3.1 |

### 2.2 Clavier, focus, composants

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| R9 | [Relecture] | G3, G5 | Ordre de tabulation | Suit l'ordre visuel et logique ; aucun `tabindex` > 0 | Grep + parcours (M1) | 2.4.3, 1.3.2 [12.8] |
| R10 | [Relecture] | G3, G5 | Lien d'évitement | Premier élément focusable, visible au focus, mène à `main` (cible focusable) | Capture focus + extrait HTML | 2.4.1 [12.7] |
| R11 | [Relecture] | G3, G5 | Focus visible et non masqué | Anneau ≥ 3:1, ≥ 2 px, jamais caché par un en-tête/pied collant, bandeau cookies ou chat | Captures focus sur éléments sous barre collante | 2.4.7, 2.4.11 (2.2 seul) [10.7] |
| R12 | [Relecture] | G3, G5 | Modales | `dialog` natif ou équivalent : focus placé à l'ouverture, contenu arrière inerte, Échap ferme, focus rendu au déclencheur, pas d'autre piège | Test clavier (M1) | 2.1.2, 2.4.3 [12.9] |
| R13 | [Relecture] | G3, G5 | Menus, onglets, accordéons | Motifs WAI-ARIA APG respectés (Entrée/Espace, flèches, Échap) ; états `aria-expanded`/`aria-selected` à jour | Test clavier + arbre | 4.1.2 [7.1] |
| R14 | [Relecture] | G3, G5 | Contenu au survol/focus | Infobulle ou menu apparu au survol : masquable (Échap), survolable, persistant | Test manuel | 1.4.13 |
| R15 | [Relecture] | G3, G5 | Raccourcis clavier | Aucun raccourci à une seule touche sans moyen de le désactiver ou le remapper | Grep `keydown` | 2.1.4 |
| R16 | [Relecture] | G3, G5 | Gestes | Toute action au glisser/geste complexe a une alternative simple (clic, boutons) ; carrousels, curseurs, drag & drop | Revue + test | 2.5.1, 2.5.7 (2.2 seul) |
| R17 | [Relecture] | G3, G5 | Annulation du pointeur | Action déclenchée au « relâché » (`click`), pas au `pointerdown` seul | Grep | 2.5.2 |
| R18 | [Relecture] | G3, G5 | Contenu tiers (carte, vidéo, iframe, widget) | Pas de piège clavier ; `title` sur `iframe` ; focus qui en sort | Test clavier sur la page contact, etc. | 2.1.2, 4.1.2 [2.1, 2.2] |

### 2.3 Formulaires

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| R19 | [Relecture] | G3, G5 | Libellés visibles | `label` visible, jamais remplacé par le seul `placeholder` ; champs obligatoires indiqués en texte | Capture + HTML | 3.3.2, 1.3.1 [11.1] |
| R20 | [Relecture] | G3, G5 | Regroupements | `fieldset` + `legend` pour radios/cases liées | HTML | 1.3.1 [11.5, 11.6] |
| R21 | [Relecture] | G3, G5 | Erreurs | Message **textuel**, relié au champ (`aria-describedby`), `aria-invalid`, dit ce qui est faux **et comment corriger** ; pas la seule couleur ; focus sur la première erreur ou résumé | Capture + HTML + test | 3.3.1, 3.3.3, 1.4.1 [11.10, 11.11] |
| R22 | [Relecture] | G3, G5 | Prévention pour envois engageants | Formulaires de commande/données légales : vérifiable, annulable ou confirmable | Parcours | 3.3.4 |
| R23 | [Relecture] | G3, G5 | Saisie redondante | On ne redemande pas une information déjà saisie dans le même parcours (sauf exception) | Parcours | 3.3.7 (2.2 seul) |
| R24 | [Relecture] | G3, G5 | Authentification | Pas de test cognitif sans alternative ; copier-coller et gestionnaires de mots de passe autorisés ; pas de CAPTCHA à reconnaissance de texte/puzzle sans alternative | Test + code | 3.3.8 (2.2 seul) |
| R25 | [Relecture] | G3, G5 | Aide cohérente | Si un moyen d'aide (contact, chat, FAQ) existe sur plusieurs pages, il est au même endroit relatif | Comparaison de pages | 3.2.6 (2.2 seul) |
| R26 | [Relecture] | G3, G5 | Pas de changement de contexte inattendu | Aucune navigation/soumission automatique au focus ou à la saisie d'un champ | Test | 3.2.1, 3.2.2 |
| R27 | [Relecture] | G3, G5 | Messages de statut | Succès, chargement, nombre de résultats, erreur asynchrone annoncés via `role="status"`/`alert`/`aria-live` sans voler le focus | Extrait HTML + test lecteur (M5) | 4.1.3 [7.5] |

### 2.4 Perception, mise en page, média

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| R28 | [Relecture] | G5 | Couleur non seule porteuse d'information | Test en niveaux de gris : erreurs, états, légendes de graphiques restent compréhensibles ; liens dans le texte distingués autrement que par la couleur (soulignement ou contraste 3:1 avec le texte + indice au focus) | Captures en niveaux de gris | 1.4.1 [3.1] |
| R29 | [Relecture] | G5 | Orientation | Le contenu fonctionne en portrait et en paysage | Captures | 1.3.4 |
| R30 | [Relecture] | G5 | Vidéo / audio | Sous-titres synchronisés, transcription, audiodescription si l'image porte de l'information ; pas de lecture automatique > 3 s sans contrôle ; lecteur utilisable au clavier | Fichiers + test | 1.2.x, 1.4.2 [4.x] |
| R31 | [Relecture] | G5 | Contenus tiers de substitution | Un contenu bloqué avant consentement (carte, vidéo) laisse un espace accessible (texte + bouton) et pas un trou vide | Capture avant consentement | 1.1.1, 4.1.2 |
| R32 | [Relecture] | G3, G5 | Cohérence | Navigation et composants identiques répétés de page en page, même ordre ; composants identiques nommés pareil | Comparaison | 3.2.3, 3.2.4 [12.2] |
| R33 | [Relecture] | G5 | Plusieurs moyens de trouver une page | Au moins deux moyens (menu + plan du site ou recherche) pour les sites de plus de quelques pages | Pages concernées | 2.4.5 [12.1] |
| R34 | [Relecture] | G5 | Langage clair | Phrases courtes, pas de jargon non expliqué, erreurs sans code technique | Relecture éditoriale | (bonne pratique, 3.1.5 est AAA) *(conseillé)* |

---

## 3. Cibles tactiles et densité

| # | Type | Porte | Point | Critère mesurable | Preuve | Réf. |
|---|---|---|---|---|---|---|
| T1 | [Auto] | G3, G5 | Taille minimale des cibles | Toute cible de pointeur ≥ **24×24 px CSS**, sauf : (1) espacement : cercle de 24 px centré sur chaque cible sous-dimensionnée ne coupe aucune autre cible ; (2) équivalent sur la même page ; (3) cible dans une phrase ou contrainte par l'interligne ; (4) taille fixée par le navigateur ; (5) présentation essentielle ou imposée | Script Playwright `boundingBox()` sur tous les liens/boutons/champs, mobile 375 px | 2.5.8 (2.2 seul) |
| T2 | [Auto] | G3, G5 | Cible recommandée par la suite | Contrôles interactifs principaux ≥ **44 px de haut** (objectif interne de la suite, plus strict que l'AA) *(conseillé)* | Même script | convention [N4]/[N5], pas une exigence WCAG AA |
| T3 | [Relecture] | G4 | Test au doigt réel | Chaque action principale se déclenche sans erreur de toucher sur un téléphone ; barre fixe et clavier virtuel ne cachent pas le champ actif | [Responsable] sur téléphone, ou émulation signalée comme simulée | 2.4.11, 2.5.8 |
| T4 | [Responsable] | G4 | Regard sur téléphone et ordinateur | Prévisualisation parcourue sur les deux | Notes du responsable | — |

---

## 4. Tests manuels obligatoires (ce que Lighthouse ne fait pas)

Chaque test se joue sur **les pages principales et les parcours critiques** (contact/formulaire, achat si vente, menu, modale, bandeau de consentement). Résultat consigné par page : Vert / Rouge / Non vérifiable + preuve. Tout est **bloquant** sauf mention.

| # | Type | Porte | Test | Mode opératoire | Critère de réussite | Preuve | Réf. |
|---|---|---|---|---|---|---|---|
| M1 | [Relecture] (+ [Responsable] sur le ressenti) | G3 (pages touchées), G5 (toutes) | **Parcours clavier complet** | Souris débranchée/ignorée. Tab, Maj+Tab, Entrée, Espace, flèches, Échap, depuis le chargement : lien d'évitement → menu (y compris mobile) → contenu → formulaire → modale → pied de page | Tout est atteignable et utilisable ; focus **toujours visible** et jamais masqué ; ordre logique ; aucun piège ; Échap ferme menus/modales et rend le focus au déclencheur | Vidéo ou séquence de captures de focus, liste des touches essayées | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11 |
| M2 | [Relecture] | G5 | **Zoom 200 %** (texte et navigateur) | Navigateur de bureau à 1280 px de large, zoom 200 % (équivaut à 640 px CSS) ; aussi « texte seul » agrandi | Aucune perte de contenu ni de fonction, aucun chevauchement, aucun texte tronqué, pas de `overflow:hidden` qui coupe | Captures à 200 % de chaque page type | 1.4.4 [10.4] |
| M3 | [Relecture] | G5 | **Reflow 320 px** | Fenêtre de 320 px CSS de large (ou zoom 400 % à 1280 px). Hauteur 256 px pour le contenu à défilement horizontal | Pas de défilement horizontal (sauf tableaux, cartes, vidéos, code où l'exception du critère s'applique) ; contenu et fonctions intacts | Captures à 320 px + `document.documentElement.scrollWidth <= innerWidth` mesuré en [Auto] | 1.4.10 [10.11] |
| M4 | [Relecture] | G5 | **Espacement du texte** | Appliquer en feuille utilisateur (bookmarklet / extension) : interligne ≥ 1,5, paragraphes ≥ 2×, lettres 0,12×, mots 0,16× de la taille de police | Aucune perte de contenu ni de fonction | Captures avant/après | 1.4.12 [10.12] |
| M5 | [Responsable] (ou testeur) + [Relecture] des résultats | G5 | **Lecteur d'écran** | NVDA + Firefox ou Chrome (Windows) ; VoiceOver + Safari (macOS/iOS) ; TalkBack si possible. Parcourir : titres, repères, liens, formulaire (libellés, erreurs, statuts), modale, menu | Structure annoncée, noms et états corrects, erreurs et messages de statut annoncés sans voler le focus, pas de contenu décoratif lu | Notes de session (ce qui est annoncé), idéalement enregistrement audio | 1.3.1, 4.1.2, 4.1.3, 3.3.1 |
| M6 | [Relecture] | G5 | **`prefers-reduced-motion`** | Activer « réduire les animations » (système) ou `emulateMedia({ reducedMotion: 'reduce' })` ; rejouer transitions, défilements, carrousels, vidéos de fond, parallaxe | Plus de mouvement non essentiel ; le nouvel état reste transmis (titre, focus, texte) ; aucune animation auto > 5 s sans pause | Captures/vidéos comparées + grep du bloc media | 2.3.3 (AAA, exigence interne), 2.2.2, 2.3.1 [13.8] |
| M7 | [Relecture] + [Responsable] | G4, G5 | **Cibles tactiles** | Voir T1–T3 sur appareil ou émulation tactile | 24×24 px minimum (ou exception) ; 44 px recommandé ; pas de cibles collées | Relevé du script T1, captures | 2.5.8 |
| M8 | [Relecture] | G5 | **Contraste en états réels** | Pipette (Color Contrast Analyzer) sur hover, focus, actif, désactivé, sélection, placeholder, texte sur image/dégradé | Seuils de A3/A4 respectés | Tableau des mesures | 1.4.3, 1.4.11 |
| M9 | [Relecture] | G5 | **Mode contraste forcé** (Windows) et mode sombre | Activer `forced-colors: active` / thème sombre | Boutons, focus, bordures et icônes restent visibles | Captures | 1.4.11 *(conseillé)* |
| M10 | [Relecture] | G5 | **Désactivation de CSS / JavaScript léger** | Page sans CSS : ordre de lecture cohérent ; sans JS : contenu et navigation de base accessibles (sauf fonctions qui exigent JS) | Contenu lisible, ordre cohérent | Captures | 1.3.2 *(conseillé)* |
| M11 | [Relecture] | G5 | **Autres navigateurs** | Firefox et Safari, en plus de Chromium (comportement du focus, `dialog`, formulaires) | Mêmes résultats que M1 | Notes | 4.1.2 *(conseillé)* |
| M12 | [Relecture] | G5 | **Rotation / orientation et taille d'écran** | Portrait et paysage mobile | Aucun contenu bloqué | Captures | 1.3.4 |

---

## 5. Obligations légales (France) et documents

| # | Type | Porte | Point | Critère mesurable | Preuve | Source |
|---|---|---|---|---|---|---|
| L1 | [Responsable] | G1 (à poser au cahier des charges), G5 | **Qualifier l'obligation du site** : secteur public, grande entreprise (CA annuel > 250 M€), site de commerce électronique B2C soumis à la directive européenne 2019/882 (en vigueur en France depuis le 28 juin 2025), ou ni l'un ni l'autre | Décision écrite dans `PORTES.md` avec la raison et la date ; si exemption micro-entreprise revendiquée (< 10 salariés **et** CA ou bilan < 2 M€) : l'écrire, avec la procédure de déclaration | `PORTES.md` | URL §8 [S5–S9] |
| L2 | [Auto] | G5 | **Page « Accessibilité »** présente et liée depuis le pied de page de **toutes** les pages si obligatoire | Lien présent partout, statut 200, texte non fictif | Crawl du site | RGAA / décret 2019-768 (cité par S4) |
| L3 | [Relecture] | G5 | **Déclaration d'accessibilité** conforme au modèle officiel de la DINUM (document obligatoire pour les organismes soumis), mentionnant : état de conformité (non / partiellement / totalement conforme) **issu d'un audit réel**, référentiel (RGAA 4.1.2), date, contenus non accessibles et raisons, voie de contact et de recours | Document lu, chaque affirmation rattachée à un audit | Page déclaration + rapport d'audit | S3, S4 |
| L4 | [Relecture] | G5 | **Audit RGAA** (si obligatoire) sur un échantillon représentatif : au minimum accueil, contact, mentions légales, accessibilité, plan du site, aide, authentification (quand ils existent), plus les pages pertinentes, les processus complets et ≥ 10 % de pages tirées au hasard | Taux de conformité = critères validés / critères applicables ; taux moyen = moyenne des taux par page | Grille d'audit | S4 |
| L5 | [Relecture] | G5 | **Schéma pluriannuel et plan d'action annuel** (si obligatoire : organismes publics) | Documents publiés | Fichiers | À vérifier : source officielle non consultée, voir §7 |
| L6 | [Relecture] | G5 | **Cohérence de la déclaration** : on ne déclare jamais « conforme » sans audit ; Lighthouse 100 n'est pas un audit RGAA | Mention rédigée avec le résultat de l'audit | Page déclaration | S4 |
| L7 | [Relecture] | G5 | **Si e-commerce B2C** : information d'accessibilité publiée et accessible au public (ex. rapport d'audit RGAA), procédure de suivi et correction en cas de doute de conformité | Page/document public | Page | S9 |
| L8 | [Responsable] | G5 | **Décision de dérogation** pour tout point non conforme connu : écrite dans `PORTES.md` (raison, date, contenu concerné, solution de contournement, date de correction), et reprise dans la déclaration | Entrée dans `PORTES.md` | Fichier | Règles de portes |
| L9 | [Relecture] | G5 | **Retour utilisateur** : moyen de signaler un défaut d'accessibilité (e-mail ou formulaire accessible) indiqué sur la page Accessibilité, avec délai de réponse promis | Contact fonctionnel testé | Page + test | S3 (modèle de déclaration) |

Rappel : ce tableau est une grille de contrôle, pas un avis juridique. La qualification de L1 et le texte de L3 sont à confirmer par un professionnel du droit en cas de doute (porte 5, ligne « vente en ligne »).

---

## 6. Correspondance WCAG 2.2 / RGAA 4.1.2 (pour ne pas se tromper de cible)

- **WCAG 2.2** est une recommandation W3C du **12 décembre 2024** (S1). Elle a **supprimé** le critère 4.1.1 « Parsing » ; elle ajoute au niveau AA : 2.4.11 Focus non masqué (minimum), 2.5.7 Mouvements de glissement, 2.5.8 Taille de cible (minimum), 3.3.8 Authentification accessible (minimum) ; et au niveau A : 3.2.6 Aide cohérente, 3.3.7 Saisie redondante (S1, S10, S11).
- **RGAA 4.1.2** (version actuelle d'après S2) : 106 critères, tests associés, s'appuie sur les critères WCAG 2.1 A et AA retenus dans la norme européenne EN 301 549 V2.1.2 ; la page ne mentionne pas WCAG 2.2. Le RGAA 5 est annoncé « fin 2026 » et ne doit pas faire suspendre les travaux en cours (S2, S12).
- Conséquence pour nous : un site peut être 100 % conforme RGAA 4.1.2 et échouer à 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 ou 3.3.8. Nos portes exigent donc les deux : **RGAA 4.1.2 pour la déclaration légale, WCAG 2.2 AA comme barre de qualité**.
- Si le RGAA 5 est publié pendant le projet : refaire cette correspondance avant la prochaine mise en ligne.

---

## 7. Hors liste (le vérificateur cherche aussi)

Le vérificateur doit signaler, même si la liste ne les nomme pas : carte/iframe qui piège le focus ; carrousel auto ; menu qui disparaît au zoom ; PDF/documents téléchargeables non accessibles (le RGAA s'applique aussi aux fichiers bureautiques liés) ; bandeau de consentement inaccessible (clavier, lecteur d'écran, focus, contraste) ; chat ou widget tiers ; contenu injecté en JavaScript sans annonce ; texte dans les images ; listes d'e-mails/newsletter ; page 404 sans titre ni lien de retour ; nouvelle fenêtre sans avertissement ; durée d'une session ou d'un délai (2.2.1) ; contenu de l'infobulle seul porteur d'information.

---

## 8. Sources réellement consultées

| Réf. | URL | Ce qui en a été retenu |
|---|---|---|
| S1 | https://www.w3.org/TR/WCAG22/ | WCAG 2.2 = Recommandation du 12 déc. 2024 ; niveaux de 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 ; 4.1.1 supprimé ; énoncés 1.4.10, 1.4.12, 2.2.2, 2.3.3 (la page était tronquée : lecture partielle) |
| S10 | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 2.5.8 : 24×24 px CSS et les 5 exceptions |
| S11 | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | 3.3.8 : test cognitif interdit sauf 4 exceptions |
| S2 | https://accessibilite.numerique.gouv.fr/methode/introduction/ | RGAA 4.1.2, 106 critères, base WCAG 2.1/EN 301 549 V2.1.2, RGAA 5 prévu fin 2026 |
| S12 | https://accessibilite.numerique.gouv.fr/ressources/notes-de-revision-4-1-2/ | 4.1.2 = deux erratums, pas de mention de WCAG 2.2 |
| S4 | https://accessibilite.numerique.gouv.fr/obligations/evaluation-conformite/ | Échantillon d'audit, taux de conformité, décret 2019-768 art. 5 |
| S3 | https://www.info.gouv.fr/accessibilite/le-cadre-legal | Obligation légale depuis la loi du 11 février 2005 ; RGAA 106 critères ; déclaration = document obligatoire, modèle officiel DINUM |
| S5 | https://www.info.gouv.fr/accessibilite/loi-accessibilite-cadre-legal-et-obligations | Acteurs : État, collectivités, organismes publics, grandes entreprises avec CA annuel > 250 M€ ; circulaire 6375/SG du 6 oct. 2022 |
| S6 | https://www.entreprises.gouv.fr/accessibilite | Exemple de déclaration réelle (RGAA 4.1.2, « partiellement conforme », taux global et moyen) : sert de modèle de structure, pas de norme |
| S7 | https://entreprendre.service-public.gouv.fr/actualites/A18669?lang=en | Directive 2019/882 applicable depuis le 28 juin 2025 ; e-commerce couvert ; exemption micro-entreprise < 10 salariés et < 2 M€ |
| S9 | https://www.economie.gouv.fr/dgccrf/professionnels-vos-produits-et-services-doivent-etre-conformes-la-directive-accessibilite | Obligations d'information (ex. rapports d'audit RGAA), contrôle DGCCRF, contraventions de 5ᵉ classe (7 500 € par manquement), 28 juin 2030 pour les contrats existants |

Sources lues mais **ne contenant pas** l'information cherchée : S5 et S3 ne donnent ni contenu détaillé de la déclaration, ni schéma pluriannuel, ni sanctions du secteur public/grandes entreprises ; S6 ne mentionne aucun seuil ni sanction. Voir « Non vérifiable ».

Fichiers internes lus : `Open Claude/05-portes-et-checklists.md`, `Open Claude/07-verificateurs.md`, `Open Claude/socle/README.md`, `ux-fundamentals-audit/SKILL.md` + `references/01-parcours-et-preuves.md`, `ux-ui-design/references/04-accessibilite-typo-couleurs-motion.md`, `qa-perf-observability/references/01-tests-e2e-accessibles-recette.md`.

---

## 9. Format du rapport du vérificateur (rappel)

Un tableau par section : `Point | Statut (Vert/Rouge/Non vérifiable) | Preuve`, puis « Hors liste » et « Non vérifié et par qui ». Verdict **ROUGE** s'il reste un point bloquant rouge ou non vérifiable. Un parcours critique non testé exclut une validation globale. Pas de note moyenne ; pas de certification de conformité (seul un audit RGAA complet en tient lieu).

---

## Ce que j'ai changé et pourquoi

Par rapport à la porte 5 de `05-portes-et-checklists.md` (4 lignes d'accessibilité), j'ai :

1. **Séparé le score Lighthouse des vrais contrôles** (§0, §1) : Lighthouse = point de départ, pas verdict.
2. **Ajouté les critères WCAG 2.2 absents de la suite** : cibles 24 px (2.5.8), focus non masqué (2.4.11), glissement (2.5.7), authentification (3.3.8), saisie redondante (3.3.7), aide cohérente (3.2.6). La fiche 04 de la suite ne cite que 2.4.11 et 3.3.8 ; la fiche 01 d'audit cite 2.5.8 sans le rendre bloquant. Ici ils sont bloquants.
3. **Distingué 24 px (AA, bloquant) et 44 px (convention de la suite, conseillé)** : la suite mélangeait les deux comme si 44 px était une exigence AA.
4. **Rendu le test manuel explicite et bloquant** (§4) : clavier, zoom 200 %, reflow 320 px, espacement du texte, lecteur d'écran, `prefers-reduced-motion`, cibles tactiles, contraste forcé. Chaque test a un mode opératoire, un critère de réussite et une preuve.
5. **Ajouté le volet légal** (§5) : qualification de l'obligation, page et déclaration d'accessibilité, audit RGAA par échantillon, directive européenne pour l'e-commerce.
6. **Précisé la correspondance WCAG 2.2 / RGAA 4.1.2** (§6) : le RGAA actuel est basé sur WCAG 2.1, donc « RGAA OK » n'implique pas « WCAG 2.2 OK ». Cette checklist vise les deux.
7. **Noté un écart entre sources** : S9 cite « RGAA v4.2.1 » comme référence alors que S2 donne 4.1.2 comme version actuelle. J'ai retenu S2 (site officiel du RGAA) ; l'écart reste à lever.

## Non vérifiable (par moi, ici)

- **Lecteur d'écran réel** (NVDA, VoiceOver, TalkBack) : aucun disponible ; M5 reste à faire par le responsable ou un testeur. Tant que M5 n'est pas fait, les points R27 et R13 ne peuvent pas être verts sur le seul code.
- **Appareil tactile réel** et **Safari/Firefox** : non testés par moi (M7, M11).
- **Numéros RGAA entre crochets** : donnés de mémoire du référentiel 4.1.2, **non confirmés** page par page ; seuls 4.5, 9.3, 10.7, 11.1, 11.10, 13.3 sont vus (comme exemples de critères non conformes dans S6). Valider contre le PDF officiel (https://accessibilite.numerique.gouv.fr/doc/RGAA-v4.1.2.pdf, apparu dans les résultats de recherche mais non ouvert) avant de les citer dans une déclaration.
- **Texte intégral de WCAG 2.2** : la page S1 était tronquée à 100 000 caractères sur 120 000 ; 2.5.7, 3.2.6, 3.3.7 n'ont été vus qu'au niveau de leur statut. Les seuils de contraste (4,5:1, 3:1) viennent de la fiche 04 de la suite, non revérifiés sur le W3C ici.
- **Contenu exact de la déclaration d'accessibilité**, **schéma pluriannuel**, **sanctions du secteur public et des grandes entreprises** : pas de source officielle consultée qui les détaille. Les lignes L3, L5, L9 s'appuient sur le seul fait que la déclaration est un « document obligatoire » avec modèle DINUM (S3) ; vérifier le modèle officiel.
- **Valeur « 50–57 % détectés par l'automatique »** : reprise de la fiche de la suite (étude Deque), non revérifiée.
- **Valeur légale précise pour ce site** (public ? CA > 250 M€ ? e-commerce ? exemption ?) : dépend du projet ; L1 à trancher, avec un juriste si besoin.
- **Efficacité réelle des scripts** (T1, A3, etc.) : ils sont décrits, pas écrits ni exécutés ; ils appartiennent au kit de départ `npm run porte` (à construire, d'après `05`).
