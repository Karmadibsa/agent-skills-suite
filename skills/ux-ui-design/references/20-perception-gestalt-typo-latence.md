---
title: Perception visuelle (Gestalt), typographie cognitive et ergonomie temporelle
issues: "#88, #98, #99, #102"
---

# 20 — Perception visuelle (Gestalt), typographie cognitive et ergonomie temporelle

Complète `01` (cognition) et `04` (WCAG/OKLCH) sur trois fondements empiriques vérifiés : organisation perceptive (`#98`), lecture typographique (`#99`) et gestion du temps réel/perçu (`#102`).

## 1. Gestalt, psychophysique & hiérarchie perceptive (`[PER-01..06]`, `#98`)

- **Sources vérifiées** : Wagemans et al. (2012, *Psychological Bulletin* `PMC3482144` / PMID `22845751`, notice `[N2]`) ; Heer & Bostock (2010, CHI `doi:10.1145/1753326.1753357`, notice `[N2]`).
- **[PER-01] Regrouper par sens & proximité avant bordures** [N2, N3] : utiliser l'espace (`8 px` interne vs `24 px` entre groupes) plutôt que d'enfermer chaque champ/bloc dans une carte ; éviter que couleur et proximité se contredisent.
- **[PER-02] Hiérarchie perceptive calibrée** [N2, N3] : combiner au plus 2 variables de saillance (taille + graisse ou position + contraste) pour l'action/donnée n° 1 — ne jamais déduire l'attention réelle d'une fausse « carte de chaleur » IA (`[N6]`).
- **[PER-03] Figure / fond fiable** [N1, N3] : vérifier superposition, ombre, verre et focus sur fond variable ; un relief décoratif ne doit jamais imiter une zone cliquable.
- **[PER-04] Limite de la psychophysique** [N2] : ne jamais transformer Weber-Fechner ou Stevens en seuils CSS absolus (taille en px, ratio fixe) : la perception dépend de la taille angulaire, de l'écran et du contexte.
- **[PER-05] Perception graphique** [N2] : position et longueur sur échelle commune facilitent les comparaisons précises (Heer & Bostock 2010), sans interdire aire/angle lorsque adaptés avec valeurs et légendes explicites.
- **[PER-06] Destin commun & continuité** [N2, N3] : un mouvement groupé peut montrer une relation s'il respecte `prefers-reduced-motion`, sans jamais porter seul le sens d'un regroupement.

## 2. Typographie cognitive & fontes (`[TYP-R01..06]`, `#99`)

- **Sources vérifiées** : Legge & Bigelow (2011, *Journal of Vision*, `doi:10.1167/11.5.8` / `PMC3428264`, notice `[N2]`), WCAG 2.2 `1.4.12` (AA) & `1.4.8` (AAA) `[N1]`.
- **[TYP-R01] Taille optique ≠ `font-size` CSS** [N2] : deux polices à `16 px` varient fortement selon hauteur d'x, graisse, largeur, approche et distance de lecture ; calibrer l'échelle sur le rendu réel plutôt que copier un pixel fixe.
- **[TYP-R02] Lisibilité, fluidité & rejet des dogmes** [N2, N3] : distinguer reconnaissance des glyphes (formulaires, chiffres `0/O`, `1/l/I`), fluidité de lecture longue et personnalité ; refuser les dogmes « sans-serif toujours meilleur sur écran » ou « police dyslexie universelle ».
- **[TYP-R03] Échelle, `45–75 ch` & `tabular-nums`** [N3, N4] : corps long entre `45` et `75 ch`, 66 en cible (`max-width: 66ch`), interligne proportionnel (`1.45–1.6` sur texte long), `font-variant-numeric: tabular-nums` sur compteurs/tableaux, sans troncature de données critiques.
- **[TYP-R04] Override WCAG `1.4.12` vs `1.4.8`** [N1] : `1.4.12` (AA) teste que le texte **ne déborde ni ne disparaît** quand l'utilisateur force interligne `1.5×`, paragraphes `2×`, lettres `0.12×`, mots `0.16×` (`00B` `ACC-04`), ce qui n'oblige pas à imposer ces écarts par défaut ; tester aussi zoom `200 %`, reflow `320 px` et langues longues.
- **[TYP-R05] Chargement des fontes sans CLS/FOIT** [N4] : privilégier WOFF2 auto-hébergé, sous-ensembles utiles, `font-display: swap` et fallback métriquement proche (`size-adjust` si besoin) pour éviter texte invisible (FOIT) et saut de page (CLS), en vérifiant la licence.
- **[TYP-R06] Expressivité sans gêner la tâche** [N3, N5] : réserver les fontes de caractère aux titres et repères ; aucun corps critique à `12 px` comme garantie universelle.

## 3. Ergonomie temporelle, latence réelle & attente (`[TIME-01..06]`, `#102`)

- **Sources vérifiées** : Jakob Nielsen (*Response Times: 3 Limits*, notice `[N3]`), Google `web.dev/articles/inp` (`INP <= 200 ms` au p75 terrain, notice `[N4]`).
- **[TIME-01] Séparer 5 temps distincts** [N4] : (1) retour d'entrée (`:active`), (2) prochain rendu (`INP <= 200 ms` p75 — qui ne mesure ni le traitement métier complet ni la durée d'une transition), (3) réponse serveur, (4) résultat métier confirmé, (5) animation de présentation. Mesurer la distribution (`p75`/`p95`), jamais la moyenne seule.
- **[TIME-02] Feedback gradué sans blocage** [N3] : `< 100 ms` immédiat ; `100 ms – 1 s` état occupé discret + **anti-scintillement** (`150–300 ms` délai avant apparition, puis `300–500 ms` maintien minimal `LOAD-01`) ; `> 1 s` squelette structuré ; `> 10 s` progression mesurable (**zéro barre factice**) ; ne jamais désactiver le copier-coller (`paste`).
- **[TIME-03] Tâches longues** [N3] : indiquer étape réelle et permettre annulation, changement d'écran ou reprise selon capacité serveur (sans promettre un traitement asynchrone absent).
- **[TIME-04] Optimistic UI stricte** [N3] : réservée aux actions réversibles à faible risque avec état *en attente* distinct d'*enregistré* et mécanisme explicite de *rollback* ; interdite sur paiements ou opérations critiques (`LOAD-01`).
- **[TIME-05] Animations interruptibles** [N3] : réactives au clic rapide, annulables au retour arrière et coupées sous `prefers-reduced-motion` (pas de délai fixe universel type « tout à 400 ms »).
- **[TIME-06] Recette temporelle** [N4] : simuler latences `100 ms`, `1 s`, `10 s` + timeout/échec réseau et double clic rapide pour vérifier absence de double envoi et conservation de saisie.
