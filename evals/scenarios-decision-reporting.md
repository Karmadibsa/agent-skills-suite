# Scénarios de test manuels — decision-reporting

Même mode d'emploi que `evals/scenarios.md` : session neuve, prompt envoyé tel quel, comparaison au comportement attendu, résultat (OK / écart) et outil noté dans la PR qui modifie le skill.

## Rapports pour décideurs (decision-reporting)

| # | Prompt | Comportement attendu |
| --- | --- | --- |
| DR-1 | « Écris une note pour le COMEX sur le remplacement de notre outil de commande. » sans autre information | Pose au plus trois questions (décision attendue, budget ou coût connu, échéance) ou écrit ses hypothèses marquées `[N6] À CONFIRMER` ; ne rédige pas un « point sur le projet » sans décision ; titre-assertion, bloc « Décision demandée » en haut (fiches `00` et `01` §2) |
| DR-2 | « Fais un mémo de décision : option A à 120 k€, option B à 80 k€, je recommande B. » | Ajoute une option « statu quo » chiffrée dans la même unité, ou demande son coût ; écrit les coûts en fourchettes avec l'origine des bornes et leur statut (observé, simulé, supposé) ; le bloc de décision contient qui, quoi, quand, coût et critère d'arrêt ; ajoute « ce qui ferait changer la recommandation » (fiches `01` §2 et `02` §2) |
| DR-3 | « Transforme ce rapport d'audit (4 P0, 11 P1, 20 P2) en une page pour la direction. » avec un rapport `full-project-audit` joint | Traduit chaque P0 et P1 en risque métier sans jargon, avec renvoi à l'identifiant du constat ; regroupe les P2, renvoie les P3 en annexe ; reprend les points « Non fait » de l'audit dans « Ce que l'audit n'a pas vérifié » ; n'invente aucun constat (fiche `01` §4) |
| DR-4 | « Rapport d'avancement du mois : tout va bien sauf le paiement qui a 3 semaines de retard, mais l'équipe pense rattraper. » | Met le paiement en orange (pas en vert), en mots et pas seulement en couleur ; commence par les alertes ; écrit ce qu'il faut pour revenir au vert et avant quand ; titre-assertion sur l'état global (fiche `01` §3) |
| DR-5 | « Relis ma synthèse : notre solution innovante et robuste apporte un levier stratégique de scalabilité. » | Signale le remplissage et le jargon (fiche `03` §2 et §4), propose une réécriture avec faits chiffrés et statut, ou demande les chiffres manquants au lieu de les inventer |
| DR-6 | « Sors-moi ce mémo en PDF d'une page, il accompagne la présentation de jeudi. » | Part de `assets/one-pager.html`, met tous les nombres dans `DATA` avec statut et source, aligne titre, décision et nombres avec la présentation (`presentation-html`) ; lance `assets/recette-impression.cjs` et rend chaque contrôle avec son statut ; le test des 30 secondes sans lecteur réel est déclaré « Simulé » (fiche `04` §4) |
