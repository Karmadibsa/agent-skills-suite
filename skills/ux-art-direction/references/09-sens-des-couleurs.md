---
title: Psychologie des couleurs, perception chromatique et palettes accessibles
issues: "#89"
---

# 09 — Psychologie des couleurs, perception et palettes accessibles

Complète `06` (palettes) et `ux-ui-design/references/04` (WCAG/OKLCH) pour les choix chromatiques sans stéréotypes (`#89`).

## 1. Ce que dit la recherche (et ce qu'elle ne dit pas) (`[COL-01..02]`)

- **[COL-01] Aucun dictionnaire universel « couleur = émotion »** [N2] :
  - Elliot & Maier (2014, *Annual Review of Psychology* 65:95–120, notice/DOI vérifié `10.1146/annurev-psych-010213-115035`) et Elliot (2015, `PMC4383146`, notice) montrent que les effets psychologiques dépendent fortement du **contexte de tâche** et souffrent de limites méthodologiques ; il est interdit d'affirmer « le bleu génère la confiance » comme loi scientifique `[N2]`.
  - Jonauskaite et al. (2020, *Psychological Science* 31(10), notice/DOI vérifié `10.1177/0956797620948810`) relèvent des associations déclarées communes **modulées par proximité linguistique et géographique** ; une association verbale déclarée ne garantit jamais un effet comportemental sur une action d'interface.
- **[COL-02] Repères culturels et collision sémantique** [N3, N5] : le tableau ci-dessous résume des **usages courants situés** (contexte occidental), toujours subordonnés au contraste `[ACC-01]` et au doublage d'état non chromatique (`WCAG 1.4.1` `[N1]`) :

| Teinte / Famille | Lectures fréquentes (occidental) | Usages pertinents | Collision / piège fréquent | Preuve |
|---|---|---|---|---|
| **Bordeaux / Lie-de-vin** | Édition, artisanat, culture, presse | Accent éditorial, marque personnelle chaude | Proche d'un fond sombre sans luminance ; confondu avec erreur critique si trop rouge | `[N3, N5]` |
| **Rouge signal (`#C82323`–`#DC2626`)** | Alerte, arrêt, action franche (design suisse, presse) | Erreur critique, suppression ou accent assumé | Décorer des étiquettes non critiques fatigue l'alerte (`WCAG 1.4.1` si sans icône/texte) | `[N1, N3]` |
| **Bleu / Indigo** | Outil technique, banque, SaaS B2B | Liens, sélection, séries comparatives | Cliché SaaS générique (`S4`, `S25`) s'il s'associe au dégradé violet-cyan | `[N3, N5]` |
| **Vert sapin / Émeraude** | Validation, progression saine | Statut validé (`✓`), hausse positive | Cliché menthe sur santé/éco ; indistinguable pour daltonisme rouge/vert sans icône | `[N1, N3]` |
| **Ocre / Laiton** | Atelier, papier chaud, mesure | Avertissement modéré, accent sur fond sombre | Contraste insuffisant (`< 4,5:1`) en texte courant sur blanc/crème | `[N1, N5]` |
| **Obsidienne / Ardoise** | Focalisation, galerie, studio | Vitrine sombre, outil pro, lecteur média | `#000000` pur agressif ; texte gris trop faible sur fond gris (`S7`) | `[N1, N3]` |
| **Ivoire / Écru chaud** | Lecture longue, édition, papier | Portfolio, documentation, tableau éditorial | Plat (`S29`) sans contraste net d'encre (`>= 7:1`) ni filets | `[N2, N5]` |

## 2. Architecture chromatique, OKLCH & dataviz (`[COL-03..04]`)

- **[COL-03] Séparer identité, sémantique et surface (zéro quota rigide)** [N4, N5] : définir les tokens par rôle (`--bg`, `--surface`, `--ink`, `--accent`, `--ok`, `--warn`, `--err`) avec variantes clair, sombre et `forced-colors`. **Aucune loi universelle « 60-30-10 », ni nombre fixe d'accents** (`[N5]` pur).
- **[COL-04] Espace perceptuel OKLCH, gamuts & dataviz** [N4] : calibrer luminosité (`L`) et saturation (`C`) en CSS Color 4 `oklch()` avec repli sRGB sûr ; en dataviz, choisir séquentielle (graduée), divergente (autour d'un zéro neutre) ou catégorielle (distinction claire entre séries, doublée par motif/libellé) plutôt que des arcs-en-ciel arbitraires.

## 3. Protocole de test en 4 étapes

1. **Contrastes rendus réels `[N1]`** : `>= 4,5:1` texte courant, `>= 3:1` grand titre et UI (y compris `:hover`, `:focus`, fonds translucides `#58` et thèmes clair/sombre/contraste élevé).
2. **Surface réelle `[N3]`** : tester la teinte à son échelle d'usage réelle (bouton, panneau, titre), jamais sur un petit carré isolé.
3. **Simulation déficience visuelle `[N3]`** : vérifier protanopie/deutéranopie/tritanopie et niveaux de gris (outil indicatif, ne remplace pas de vrais utilisateurs) pour confirmer qu'aucune information ne dépend de la seule teinte.
4. **Test des 3 mots spontanés `[N6]`** : montrer l'écran d'ouverture `5 s` à `3–5` personnes cibles sans contexte et comparer leurs adjectifs avec l'intention posée au brief.
