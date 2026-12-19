# PWA : manifeste, service worker, hors ligne

Id : `pwa` · Stack : HTML/JS sans dépendance · Statut : prototype

## À quoi ça sert
Rendre un site installable, avec une page hors ligne et une mise à jour maîtrisée.

## Principe
Pages : réseau d'abord, repli cache puis `/hors-ligne.html`. Statiques : cache d'abord. `/api/`, non-GET et autres origines : jamais interceptés. Le cache est versionné (`VERSION`), l'ancien est supprimé à l'activation. Un nouveau worker attend ; `registerSW(onUpdate)` laisse la page proposer « Recharger ».

## Utilisation
Copier `sw.js` et `manifest.webmanifest` et `hors-ligne.html` à la racine publique, ajouter `<link rel="manifest" href="/manifest.webmanifest">` et les icônes 192, 512 et maskable. Incrémenter `VERSION` à chaque déploiement. Netlify : `sw.js` en `Cache-Control: no-cache`.

## Limites déclarées
Pas de synchronisation en arrière-plan ni de notifications. Les pages protégées par session ne doivent pas être mises en cache partagé : exclure leur chemin si besoin.

## Contre-indications
Données sensibles hors ligne : ne rien précacher.

## Tests
`node --test briques/pwa/tests/*.test.mjs` (7 tests : précache, nettoyage, exclusions, hors ligne, manifeste).
