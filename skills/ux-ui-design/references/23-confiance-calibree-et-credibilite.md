---
title: Confiance calibrée, crédibilité et honnêteté des interfaces
issues: "#101, #109"
---

# 23 — Confiance calibrée, crédibilité et honnêteté

Complète `12` (Human-AI) et `21` (sémiotique). Référence fondatrice : Lee & See (2004, *Trust in automation: designing for appropriate reliance*, `Human Factors 46(1)`, notice `[N2]`). L'objectif n'est **pas** de maximiser aveuglément la confiance, mais de la **calibrer** sur la fiabilité réelle du système.

## 1. Les trois régimes de confiance (`[TRUST-01..02]`)

| Régime | Risque concret | Correction d'interface |
|---|---|---|
| **Sous-confiance** *(rejet injustifié)* | La personne refait à la main un calcul juste faute d'explication | Montrer source, méthode résumée, horodatage et preuve cliquable |
| **Confiance calibrée** *(cible)* | Sait quand valider vite, quand vérifier, et quand reprendre la main | Séparer observé / estimé / généré par IA + signaler limites |
| **Sur-confiance** *(validation aveugle)* | Approuve une erreur critique d'IA ou une projection fragile sans relire | Mettre en évidence incertitude, cas ambigus et aperçu/diff avant validation |

- **[TRUST-01] Provenance, fraîcheur et incertitude visibles (`#109`)** [N2, N3] : distinguer visuellement par étiquette + style ce qui est **observé / mesuré** (source + horodatage réel), **estimé / calculé** (intervalle ou hypothèse) et **généré par IA** (à relire). Afficher l'âge de toute donnée synchronisée (*Data freshness*).
- **[TRUST-02] Limites et portée explicites (`#109`)** [N2] : exposer clairement ce que le système **n'a pas pu vérifier** (`Non fait`, capteur absent, jeu incomplet, exception hors champ) plutôt qu'employer un ton péremptoire ou des décimales factices.

## 2. Honnêteté commerciale & friction proportionnelle (`[TRUST-03..04]`)

- **[TRUST-03] Zéro preuve sociale ni urgence fabriquée (`#109`)** [N1, N3] : interdiction stricte des compteurs en direct inventés, avis clients fictifs (`S13`), comptes à rebours trompeurs, cases pré-cochées, coûts révélés au dernier écran et boutons d'opposition masqués (DSA Art. 25, DGCCRF, notice `[N1]`).
- **[TRUST-04] Friction proportionnée au risque (`#101`, `#109`)** [N3] :
  - **Faible risque / réversible** (archiver, trier, modifier un brouillon) → action directe en 1 clic + Toast *Annuler* (`5–8 s`).
  - **Risque élevé / irréversible** (paiement, suppression définitive, envoi collectif, automatisme en prod) → récapitulatif explicite (cible, quantité, coût, conséquence) + confirmation nommée (`Supprimer « Dupont »`) sans pré-remplissage trompeur.

## 3. Contre-exemples & recette

- **À rejeter** : pastille « Fiabilité 99 % · Vérifié par IA » sans méthode ; mélange silencieux de chiffres réels et projetés ; bouton « Tout appliquer automatiquement » sans montrer les écarts.
- **Recette** : montrer un écran d'aide à la décision `5 s` — vérifier qu'on repère l'origine des données, leur date, une limite éventuelle et comment annuler ou reprendre la main.
