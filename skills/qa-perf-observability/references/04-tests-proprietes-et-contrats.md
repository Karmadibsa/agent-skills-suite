---
title: Tests basés sur les propriétés, mutation et observabilité minimale utile
issues: "#134, #143"
---

# Tests d'invariants et observabilité minimale utile

## 1. Tests par propriétés et mutation (`[TST-01..03]`)

- **[TST-01] Tester les invariants et propriétés, pas seulement 2 exemples** [N3] : sur les parseurs, calculs financiers, conversions d'unités ou automates d'états, vérifier des propriétés universelles (*round-trip* encode/décode, conservation des totaux en centimes, monotonicité, idempotence) sur un large jeu de cas générés ou bornes extrêmes.
- **[TST-02] Test de mutation ciblé** [N4] : vérifier sur le cœur métier critique que casser volontairement une condition (`>` en `>=`, supprimer un contrôle d'auth) fait réellement échouer au moins un test ; éliminer les assertions décoratives (`expect(res).toBeDefined()` seul).
- **[TST-03] Valeur métier avant pourcentage de couverture** [N4] : 90 % de couverture sur des accesseurs ne vaut rien face à 0 % sur une transition de paiement ou un cas d'erreur réseau. Prioriser règles `RM-XX`, transitions interdites et limites.

## 2. Observabilité minimale utile (`[OBS-01..03]`)

- **[OBS-01] Quatre signaux utiles avant l'empilement de graphes** [N4] : mesurer latence (p95), taux d'erreur (`4xx`/`5xx`), trafic/volume et saturation (mémoire/file) avant d'ajouter des métriques gadgets.
- **[OBS-02] Corrélation par `request_id` sans PII** [N1/N4] : propager un identifiant de requête dans les logs structurés JSON et masquer systématiquement jetons, mots de passe, emails et données de santé (`Zero PII` RGPD).
- **[OBS-03] Reproductibilité de diagnostic** [N4] : chaque anomalie critique journalise l'opération, le code d'erreur stable et la cause sans trace stack brute exposée à l'utilisateur. Pour le débogage visuel ou console en boucle assistée, voir aussi le panorama d'outils (ex. `ChromeDevTools/chrome-devtools-mcp`) dans `docs/ecosysteme-outils-externes.md`.

## Contre-exemples & recette

- **À rejeter** : suite de tests à 100 % mockée qui passe même si l'état métier autorise un remboursement double, ou logs imprimant le `Authorization: Bearer ...` complet.
- **Recette** : 1 test d'invariant/propriété exécuté + vérification qu'aucun secret/PII n'apparaît dans les logs de test.
