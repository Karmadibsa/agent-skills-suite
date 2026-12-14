---
title: Confiance calibrée, crédibilité et honnêteté des interfaces
issues: "#101, #109"
---

# Confiance calibrée, crédibilité et honnêteté

Référence principale : Lee & See (2004), *Trust in automation: designing for appropriate reliance* (`Human Factors 46(1)`, `[N2]`). L'objectif d'une interface n'est **pas** de maximiser aveuglément la confiance de l'utilisateur, mais de la **calibrer** sur la fiabilité réelle du système — pour éviter à la fois le rejet injustifié et la sur-confiance dangereuse (ex. valider sans relire un résultat d'automatisation ou d'IA erroné).

## Règles opérationnelles (`[TRUST-01..04]`)

- **[TRUST-01] Provenance, fraîcheur et incertitude visibles [N2, N3]** : distinguer visuellement ce qui est **observé / mesuré** (avec source et horodatage réels), **estimé / calculé** (avec hypothèse ou intervalle) et **généré par IA** (à relire). Sur toute donnée datée, indiquer son âge (`Data freshness`).
- **[TRUST-02] Limites et portée explicites [N2]** : montrer ce que le système **ne peut pas vérifier** ou les cas hors périmètre (ex. contrôle `Non fait`, capteur absent, zone non couverte) plutôt que masquer l'incertitude derrière un ton affirmatif ou une fausse précision à deux décimales.
- **[TRUST-03] Zéro preuve sociale ou urgence fabriquée [N1, N3]** : interdiction absolue des compteurs en direct fictifs, avis clients inventés (`S13`), comptes à rebours trompeurs, cases pré-cochées ou désinscriptions cachées (`12-coga-humain-ia-ethique-i18n.md`, DGCCRF / DSA / WCAG).
- **[TRUST-04] Friction proportionnelle au risque [N3]** : rendre les actions réversibles simples (`1 clic + Annuler`), mais poser un récapitulatif explicite (cible, montant ou impact) et une confirmation nommée avant toute action irréversible, automatisée ou coûteuse.

## Contre-exemples & recette

- **À rejeter** : badge « Fiabilité 99 % · Vérifié par IA » sans méthode ni source ; mélange sans étiquette de vraies données client et de données simulées ; bouton « Tout valider automatiquement » sans aperçu des éléments douteux.
- **Recette** : sur chaque vue d'aide à la décision, vérifier qu'une personne distingue en `< 5 s` l'origine des chiffres, leur fraîcheur et l'action de reprise manuelle en cas de doute.
