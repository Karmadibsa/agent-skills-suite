# 06 — Recette des cookies et traceurs

À charger pour vérifier un bandeau, un site existant ou une mesure d'audience. Les règles sont dans la fiche 02, l'intégration dans la fiche 04. Ici : la preuve. Un relevé technique ne vaut jamais avis juridique ni conformité.

## 1. Inventorier avant de juger

La règle vise toute lecture ou écriture sur l'appareil, pas seulement les cookies : `localStorage`, `sessionStorage`, IndexedDB, identifiants publicitaires, empreinte [N1, article 82 ; N3, CNIL].

| Nom | Déposé par | Finalité | Durée | Nécessaire au service demandé ? | Preuve |
| --- | --- | --- | --- | --- | --- |
| <nom, jamais la valeur> | site ou domaine tiers | <une phrase> | <jours> | oui, parce que… / exempté sous conditions / non, consentement | <relevé, documentation> |

Un nom inconnu reste « à qualifier ». Ne pas deviner sa finalité à partir du nom.

## 2. Cinq situations, chacune dans un navigateur neuf

| Situation | Attendu |
| --- | --- |
| Avant tout choix | Rien de soumis au consentement n'est déposé, lu ou appelé, pixels et polices tierces compris |
| Refus | Rien de plus, sauf la mémoire du refus ; le choix n'est pas redemandé aussitôt |
| Accord | Seulement les finalités acceptées ; tester aussi un accord partiel |
| Retrait | Aussi simple que l'accord ; plus d'appel ni de traceur actif après rechargement |
| Aucun choix, on continue à naviguer | Vaut refus [N3] |

Automatisé pour les quatre situations principales : [`assets/recette-cookies.mjs`](../assets/recette-cookies.mjs).

```text
node <dossier-du-skill>/assets/recette-cookies.mjs https://… --refuser "text=Tout refuser" --accepter "text=Tout accepter" --rouvrir "text=Gérer les cookies"
```

Le lancer depuis la racine du projet testé : il y cherche Playwright. Il relève les noms, durées, protections et domaines appelés, jamais les valeurs. `--exempts` n'accepte que des noms justifiés dans l'inventaire. Code 2 : une étape n'a pas été jouée, le résultat est incomplet. Playwright absent : refaire les mêmes situations à la main, en navigation privée (outils du navigateur, onglets Application et Réseau), et le noter.

Le fournisseur peut retirer un accès sans effacer un cookie tiers : dans ce cas, noter ce qui reste et vérifier qu'il n'est plus lu.

## 3. À vérifier à la main

- Refuser et accepter au même niveau, même format ; finalités présentées avant le choix ; cases décochées.
- Liste à jour des responsables accessible depuis le premier niveau.
- Choix par finalité réellement appliqué, pas seulement affiché.
- Bandeau utilisable au clavier et au lecteur d'écran, lisible à 320 px et à 200 %.
- Lien permanent pour changer d'avis.
- Un CAPTCHA, une vidéo, une carte ou un bouton de partage intégré peut lire ou écrire sur l'appareil : le tester aussi.

## 4. Mesure d'audience sans consentement

Exemption **sous conditions**, jamais acquise par le nom de l'outil [N3, CNIL, page du 4 juillet 2025] : seule finalité de mesure pour le compte exclusif de l'éditeur, statistiques anonymes uniquement, aucun recoupement ni transmission à des tiers. La CNIL recommande aussi d'informer les personnes, de limiter le traceur (treize mois cités en exemple, sans prolongation à chaque visite) et de garder les données vingt-cinq mois au plus. Un fournisseur qui réutilise les données pour lui-même sort de l'exemption. Configuration à vérifier, pas seulement contrat.

La CNIL juge une mémoire du choix de six mois « en général appropriée ».

## 5. Protéger les cookies nécessaires

`Secure`, `HttpOnly` si JavaScript n'en a pas besoin, `SameSite` explicite (la valeur par défaut varie selon le navigateur), durée courte, préfixe `__Host-` pour une session quand c'est possible [N4, MDN]. Un cookie lisible par JavaScript n'est pas forcément une faute : dire pourquoi il doit l'être.

## 6. Rendre le résultat

Une ligne par point : situation, nom, constat, preuve, action, à faire valider par qui. Trois classes : **observé**, **à qualifier**, **non fait**. Écrire « aucun traceur observé avant le choix sur cette page, ce navigateur, cette date », jamais « site conforme ».

## Sources lues le 21 décembre 2026

[CNIL, mettre son site en conformité](https://cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite), [CNIL, mesure d'audience](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience), [CNIL, questions et réponses](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ), [MDN, Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).
