---
title: Séries temporelles, optimisation sous contraintes, risques et épistémologie
issues: "#162, #163, #165, #166"
---

# 14 — Séries temporelles, optimisation sous contraintes, risques et épistémologie

Complète `11` (KPI/échelles) et `13` (causalité/incertitude) dès qu'un outil affiche des prévisions, réalise des arbitrages ou justifie une décision chiffrée (`#162`, `#163`, `#165`, `#166`).

## 1. Séries temporelles & prévisions vérifiables (`[TS-01..03]`)

- **[TS-01] Baseline naïve de référence (`#162`)** [N2]/[N4] : comparer toute prévision à une référence simple (dernière valeur observée ou même période précédente) afin de prouver que le modèle apporte mieux qu'un calcul trivial.
- **[TS-02] Zéro fuite du futur (*temporal leakage*) (`#162`)** [N4] : évaluer toute projection sur une fenêtre strictement chronologique (passé → futur), jamais sur un découpage aléatoire, et signaler ruptures d'historique, jours fériés ou valeurs manquantes.
- **[TS-03] Incertitude visible sur l'horizon (`#162`)** [N3] : représenter visuellement l'écart ou intervalle de prévision qui s'élargit avec l'horizon temporel, en distinguant nettement le réalisé du projeté (style de trait + légende).

## 2. Optimisation sous contraintes & analyse de risques (`[RISK-01..02]`)

- **[RISK-01] Contraintes, objectif et sensibilité explicites (`#163`)** [N4] : lors d'une allocation de budget, planning ou stock, montrer l'objectif optimisé, les contraintes bloquantes et au moins un test de sensibilité (« que se passe-t-il si le délai ou le coût dérive de ±20 % ? »).
- **[RISK-02] Incertitude sans fausse précision (`#166`)** [N3]/[N5] : présenter scénarios bas / central / haut avec hypothèses nommées plutôt qu'un score de risque ou coût unique affiché à la deuxième décimale ; pour des estimations critiques, mentionner la probabilité qualitative calibrée et l'impact maximal.

## 3. Assurance analytique & épistémologie (`[EPI-01]`)

- **[EPI-01] Qualifier chaque énoncé chiffré (`#165`)** [N3] : étiqueter explicitement ce qui est **observé** (mesuré sur périmètre connu), **estimé** (reconstitué avec méthode), **simulé** (hypothèses déclarées) ou **non vérifié** ; ne jamais présenter une extrapolation comme un fait acquis.

## Contre-exemples & recette

- **À rejeter** : prévision de ventes à 12 mois tracée en ligne pleine continue à `142 387,12 €` sans bande d'incertitude ni comparaison à une moyenne saisonnière ; simulateur de planning qui cache les goulots en cas de retard.
- **Recette** : vérifier la séparation visuelle observé / projeté, l'affichage explicite des hypothèses modifiables et la présence d'une baseline simple sur toute courbe prédictive.
