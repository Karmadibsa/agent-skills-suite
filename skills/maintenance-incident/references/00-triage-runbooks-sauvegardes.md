# 00 — Triage, marche à suivre et sauvegardes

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

## 3. Marche à suivre [N4]

1. **Isoler** : reproduire dans un environnement contrôlé avec le plus petit jeu de données qui suffit ; identifier le composant fautif.
2. **Corriger** : seulement le nécessaire ; pas de refonte pendant une urgence.
3. **Vérifier** : test qui échoue sans le correctif et passe avec, puis toute la suite.
4. **Tracer** : cause, portée et impact dans `CHANGELOG.md` (`Fixed`), état dans `docs/HANDOFF.md`.

## 4. Grille avant clôture

| N° | Point | Critère | État |
| --- | --- | --- | --- |
| 1 | Sauvegarde | Copie faite et vérifiée avant les travaux, si des données sont touchées | ☐ |
| 2 | Reproduction | Incident reproduit avec un jeu de test documenté, ou impossibilité écrite | ☐ |
| 3 | Correction ciblée | Rien hors du périmètre | ☐ |
| 4 | Nettoyage | Ni code mort, ni commentaire provisoire, ni fichier orphelin, ni journal de débogage | ☐ |
| 5 | Non-régression | Test ciblé ajouté, suite au vert | ☐ |
| 6 | Traçabilité | `CHANGELOG.md` et `docs/HANDOFF.md` à jour | ☐ |

## Compléments (Retour terrain LunAndRun, novembre 2026)

### Statut d'un retour ou d'un ticket

Un retour ne passe à « traité » **qu'une fois la correction en production** et vérifiée. Avant : « corrigé, en attente de mise en ligne ». Critère : aucun retour « traité » dont la correction n'est pas déployée.

### Sauvegarde manuelle avec rappel (option)

Quand le propriétaire refuse d'automatiser les sauvegardes (par exemple pour ne confier aucune clé à un service) :

- sauvegarde manuelle tous les 1 à 2 mois, procédure écrite pas à pas ;
- rappel visible par le propriétaire seul après 2 mois sans sauvegarde, avec un bouton « J'ai fait une sauvegarde » qui enregistre la date ;
- un essai de restauration au moins une fois, pour vérifier que la sauvegarde est exploitable.

Limite à dire clairement : le risque d'oubli est réel ; la sauvegarde automatique reste préférable quand elle est acceptable.
