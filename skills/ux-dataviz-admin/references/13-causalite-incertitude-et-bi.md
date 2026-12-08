---
title: Couche sémantique BI, causalité et communication de l'incertitude
issues: "#158, #164, #168"
---

# Couche sémantique BI, causalité et incertitude lisible

Un graphique propre peut mener à une mauvaise décision s'il mélange deux définitions d'un même KPI, confond corrélation et cause ou cache la marge d'erreur.

## 1. Couche sémantique & grain unique (`[BI-01..02]`)

- **[BI-01] Une définition officielle par métrique** [N4] : consigner formule exacte, périmètre (ex. hors taxes / remises déduites / comptes tests exclus) et source dans une définition unique ; interdire deux formules différentes d'un même libellé (« revenu », « utilisateur actif ») entre deux écrans.
- **[BI-02] Grain explicite et séparation faits / dimensions** [N4] : vérifier l'unité d'une ligne de faits (1 ligne = 1 commande ou 1 ligne de commande ?) avant toute jointure ou somme afin d'éviter les doubles comptes.

## 2. Inférence causale & biais d'interprétation (`[CAUS-01..03]`)

- **[CAUS-01] Corrélation ≠ causalité** [N2] : ne jamais titrer « X a provoqué +20 % » à partir d'une simple co-évolution observée sans protocole comparatif ; nommer les facteurs confondants évidents (saisonnalité, campagne marketing, changement de tarif).
- **[CAUS-02] Contrôler les biais de sélection et du survivant** [N2] : préciser qui manque dans les données (utilisateurs partis, sessions non suivies, capteurs coupés).
- **[CAUS-03] Base de comparaison et effet de volume** [N2] : toute évolution en pourcentage s'accompagne de l'effectif absolu (`+50 %` sur `n = 4` reste du bruit).

## 3. Data Storytelling & incertitude honnête (`[INC-01..02]`)

- **[INC-01] Afficher `n`, fourchette ou intervalle sans fausse précision** [N3] : arrondir à la précision utile à la décision et montrer la bande d'incertitude ou l'écart min–max sur les prévisions.
- **[INC-02] Titre décisionnel factuel** [N4] : énoncer en titre la conclusion vérifiée par les données et sa limite principale plutôt qu'un intitulé générique (« Statistiques mensuelles »).

## Contre-exemples & recette

- **À rejeter** : « La nouvelle couleur a augmenté les ventes de 18,42 % » calculé sans groupe témoin pendant une semaine de soldes, ou total gonflé par une jointure 1-N non agrégée.
- **Recette** : chaque métrique affichée renvoie à sa formule unique + mention de l'effectif `n` / période sur les comparatifs.
