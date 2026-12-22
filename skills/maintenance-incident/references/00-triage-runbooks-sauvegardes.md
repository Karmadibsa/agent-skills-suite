# 00 — Triage, incident et clôture

Références : pratiques SRE et DORA, appliquées simplement ; RGPD art. 32.

## 1. Priorités [N4]

| Priorité | Exemples | Action |
| --- | --- | --- |
| 1 — Urgent | Perte ou risque de perte de données, faille critique, parcours principal bloqué sans contournement | Agir tout de suite : isoler, restaurer si nécessaire, prévenir les personnes touchées (une violation de données personnelles peut devoir être notifiée à la CNIL : `legal-compliance`) |
| 2 — Important | Fonction clé dégradée avec contournement, erreur de calcul sur un cas réel | Corriger en priorité, dans un délai annoncé (ex. 24 à 48 h) |
| 3 — Courant | Bug mineur, défaut d'affichage, idée d'amélioration | Noter pour arbitrage ; une idée passe par `project-discovery-validation` |

## 2. Protéger les données avant d'intervenir [N1 / N4]

- **Sauvegarde préalable** : avant de toucher à une base, un schéma, une migration ou des fichiers d'utilisateurs, faire une copie isolée et la vérifier.
- **Expurger les diagnostics (`SEC-AUDIT-REDACT`)** : messages d'erreur, traces, journaux, captures, tickets et `HANDOFF.md` ne contiennent ni donnée personnelle ni secret en clair (clé d'API, jeton, mot de passe, cookie, URL signée, chaîne de connexion). Masquer avec `[REDACTED]`, sans préfixe, suffixe ni extrait ; recommander la révocation ou la rotation, sans jamais essayer un vrai jeton.
- **RGPD art. 32** : sauvegardes protégées (chiffrées si elles contiennent des données personnelles), données de test purgées.

## 3. Priorité 1 : contenir d'abord

La cause peut attendre, les dégâts non. Dans l'ordre :

1. **Noter l'heure et les faits** : symptôme, début, qui est touché, dernier changement (déploiement, migration, configuration, dépendance, certificat, quota, facture impayée).
2. **Garder les preuves** avant qu'elles disparaissent : journaux, identifiant de la version en ligne, copie de l'état actuel des données.
3. **Arrêter l'aggravation**, au moindre risque : retour à la version précédente (`release-deployment` fiche `00`, §3), fonction désactivée par son drapeau, écritures suspendues ou page de maintenance, clé révoquée (`clean-code-security` fiche `02`, §1). Toute action sur la production se propose et attend l'accord.
4. **Vérifier** que les dégâts ont cessé, pas seulement que l'erreur a disparu de l'écran.
5. **Prévenir** les personnes touchées : ce qui ne marche pas, ce qu'elles doivent faire, prochain point à telle heure. Ne rien affirmer sur la cause avant de l'avoir prouvée.
6. **Données personnelles perdues, modifiées ou exposées** : violation possible, à documenter ; notification à la CNIL sous 72 heures si risque (`legal-compliance` fiche `02`).

Données perdues ou abîmées : ne pas restaurer par-dessus. Restaurer à côté (fiche `01`), comparer, puis réinjecter ou basculer avec l'accord du propriétaire, en disant ce qui sera perdu depuis la sauvegarde.

## 4. Après stabilisation : compte rendu d'incident

Pour une priorité 1, ou un incident qui revient. Sans chercher de coupable, dans `docs/incidents/AAAA-MM-JJ-titre.md` :

```markdown
# <titre> — priorité 1
Impact : qui, quoi, combien de temps, données touchées
Chronologie : détection, actions, fin (heures)
Cause prouvée : (ou « non établie », avec ce qui manque)
Ce qui a aidé / ce qui a manqué
Actions : une ligne = action, responsable, échéance, preuve attendue
```

## 5. Clôture

| N° | Point | Critère |
| --- | --- | --- |
| 1 | Sauvegarde | Copie faite et vérifiée avant les travaux, si des données sont touchées |
| 2 | Reproduction | Reproduit avec un jeu de test documenté, ou impossibilité écrite |
| 3 | Correction ciblée | Rien hors du périmètre ; ni code mort, ni journal de débogage |
| 4 | Non-régression | Test qui échoue sans le correctif, passe avec ; suite au vert |
| 5 | En production | Correctif déployé, et symptôme vérifié absent |
| 6 | Traçabilité | `CHANGELOG.md` (`Fixed`) et `docs/HANDOFF.md` à jour |

Un retour ne passe à « traité » **qu'au point 5**. Avant : « corrigé, en attente de mise en ligne » (retour terrain LunAndRun, novembre 2026).
