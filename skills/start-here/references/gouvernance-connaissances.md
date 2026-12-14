---
title: Gouvernance, ingénierie des connaissances et registre sourcé
issues: "#97, #156, #185"
---

# Gouvernance, ingénierie des connaissances et registre sourcé

À charger avant d'ajouter une discipline, une règle normative ou une source scientifique dans la suite (`#97`, `#156`, `#185`). Empêche l'empilement de citations décoratives, la dérive sémantique et les règles contredites.

## 1. Taxonomie, provenance & récupération ciblée (`[KNOW-01..02]`, `#156`)

- **[KNOW-01] Schéma canonique de toute règle ou source (`#97`, `#185`)** [N4] : toute entrée ajoutée au registre (`00B`) ou à une fiche `references/` consigne :
  1. **ID stable et unique** (vérifié automatiquement par `scripts/check_skills.py`, jamais réattribué après retrait) ;
  2. **Intention, déclencheur, portée & exceptions explicites** ;
  3. **Source primaire exacte** : auteur/organisme, année/version/section, URL officielle ou DOI vérifié, date de vérification, et **statut d'accès réel** (`texte intégral`, `abstract`, `notice`, `repéré`) ;
  4. **Niveau `[N1]`–`[N6]` honnête** (voir §2) + **critère de recette testable**.
- **[KNOW-02] Taxonomie & anti-duplication (`#156`)** [N4] : rattacher chaque fiche à un seul skill propriétaire via `index-fiches.md` (généré par `check_skills.py --fix`) ; renvoyer par lien plutôt que dupliquer le même bloc entre deux skills (sauf copies strictement synchronisées comme `00B` et `skill-preamble.md`).

## 2. Séparation étanche preuve scientifique / obligation / décision maison (`[KNOW-03]`)

- `[N1]` **Obligation légale ou norme officielle** applicable (ex. WCAG 2.2 AA, RGPD Art. 5 & 25, DSA Art. 25).
- `[N2]` **Résultat scientifique publié** (strictement borné à sa méthode, sa population et ses limites).
- `[N3]` **Recommandation empirique / corps de doctrine UX** (NN/g, WAI-ARIA APG, Baymard public, ISO 9241-210 notice).
- `[N4]` **Convention d'ingénierie** (RFC 9110/9457, CWV p75, architecture tokens, grilles de test).
- `[N5]` **Décision interne de la suite ou choix esthétique** (ex. les 8 principes maison inspirés d'Apple HIG sont un choix `[N5]`, jamais présentés comme une loi `[N1]` ni un résultat `[N2]`).
- `[N6]` **Hypothèse ou simulation LLM non testée** auprès de vrais utilisateurs.

## 3. Exemples normatifs vérifiables (WCAG 2.2 & WAI-APG, `#185`)

| Référence vérifiée (`[N1]/[N3]`) | Clause & valeur exacte | Précision / limite obligatoire |
|---|---|---|
| **WCAG 2.2 · 1.4.3 / 1.4.11** `[N1]` | Contraste texte normal `>= 4,5:1`, grand texte `>= 3:1`, composants/icônes UI `>= 3:1` | Logos, texte purement décoratif et composants inactifs exclus selon texte normatif |
| **WCAG 2.2 · 2.5.8 (AA)** `[N1]` | Cible minimale `24 × 24 CSS px` | Exceptions inline ou espacement équivalent de `24 px` |
| **WCAG 2.2 · 1.4.4 / 1.4.10 / 1.4.12** `[N1]` | Zoom `200 %`, reflow `320 CSS px`, tolérance aux espacements utilisateur (`1.5×`, `2×`, `0.12×`, `0.16×`) | Voir détail dans `00B` `ACC-04` et `ux-ui-design` fiche `20` |
| **WCAG 2.2 · 2.1.1 / 2.4.7 / 4.1.2** `[N1]` | Tout utilisable au clavier, focus visible, nom/rôle/valeur exposés | — |
| **WAI-ARIA APG** `[N3]` | Guide de patrons clavier/ARIA | **Non normatif seul** : toujours tester le comportement réel au clavier et lecteur d'écran |

## 4. Hygiène continue & retrait (`[KNOW-04..05]`)

- **[KNOW-04] Zéro source ou taux inventé (`#97`)** [N4] : si une norme ou étude est derrière un paywall (`ISO 9241-210` texte complet, rapports Baymard payants), indiquer `notice / accès restreint`, ne jamais inventer de numéro de clause ni citer de passage protégé.
- **[KNOW-05] Contrôle de couverture & contradictions (`#156`, `#185`)** [N4] : lors de toute vague d'enrichissement, traquer liens morts, règles orphelines non routées et contradictions avec `00B`, et vérifier par `python scripts/check_skills.py --strict` + un scénario dans `evals/`.
