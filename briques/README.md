# Briques de code réutilisables

Code de référence testé que les agents copient au lieu de redévelopper. Liste extensible : pour ajouter une brique, copier `_modele-fiche.md` dans `briques/<id>/fiche.md`, ajouter `catalogue.jsonl`, `src/` et `tests/`.

| Id | Rôle |
|---|---|
| `session-code-unique` | Accès par code partagé, cookie signé glissant, révocation `SESSION_EPOCH`, limite d'essais |
| `refresh-token` | Jeton d'accès court + jeton de rafraîchissement à rotation et détection de réutilisation |
| `pwa` | Manifeste, service worker versionné, page hors ligne, mise à jour proposée |

## Tester en local (Node 20+, aucune dépendance)

```
node --test briques/*/tests/*.test.mjs
python scripts/check_briques.py
```

Règles : jamais de secret, de code privé ni de donnée sensible dans une brique ; aucune mise en production sans validation d'Axel ; une brique déclare ses limites dans sa fiche.
