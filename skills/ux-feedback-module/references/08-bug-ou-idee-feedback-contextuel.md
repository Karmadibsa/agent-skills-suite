# 08 — Module « Bug ou idée ? »

Un testeur montre un endroit de l'écran, écrit ce qui ne va pas, relit, puis partage. Le module n'enregistre **que ce qu'il voit et accepte** (`PRIV-FEEDBACK`).

## 1. Quand l'activer

| Contexte | Réglage |
| --- | --- |
| Prototype, recette, données fictives | Actif |
| Production | Seulement si le propriétaire l'a décidé, ou pour des comptes testeurs |
| Santé, finance, mineurs, ou sensibilité inconnue | **Désactivé**, sans capture ni diagnostic, jusqu'à une revue et une configuration écrites |

## 2. Parcours

```
Repos → Choisir l'endroit → Écrire → Vérifier → Terminé
             ↘ « Sans choisir d'élément » ↗
```

1. **Repos.** Deux accès discrets : « Bug ou idée ? » et « Mes retours », avec leur nombre. Aucune écoute de la page. Ils ne recouvrent jamais l'action principale ni une barre basse (`env(safe-area-inset-bottom)`), font au moins 44 px au doigt et disparaissent à l'impression.
2. **Choisir.** L'élément survolé ou parcouru est entouré. Une consigne et « Annuler » restent visibles. Le clic **désigne** sans déclencher l'action de la page.
3. **Écrire.** Type (bug ou idée) et description obligatoires. Titre, étapes et gravité facultatifs. « Élargir la zone » et « Changer d'élément » gardent le texte.
4. **Vérifier.** Aperçu exact du texte, des données jointes et des images. Chaque pièce se retire seule.
5. **Terminé.** Copier, exporter ou envoyer, sur action volontaire.

Échap annule le choix. Dans le formulaire, Échap demande avant de perdre un texte.

## 3. Ce qui est enregistré

Construire l'objet champ par champ. **Ne jamais collecter large puis nettoyer.**

| Autorisé | Jamais |
| --- | --- |
| Identifiant de composant prévu pour cela (`data-component`) | HTML de la page, texte affiché, classes, attributs quelconques |
| Balise, rôle, position, taille | Valeur d'un champ |
| Route générique : `/commandes/:id` | Adresse complète, paramètres, identifiant réel |
| Version, taille de fenêtre | Cookies, en-têtes, corps de requêtes, jetons |
| Texte écrit par le testeur | Suivi des clics ou des touches |

```json
{
  "id": "FBK-20261215-8F3A",
  "at": "2026-12-15T14:22:10Z",
  "kind": "bug",
  "title": "Le bouton reste grisé",
  "body": "Tous les champs sont remplis mais je ne peux pas valider.",
  "repro": "Ouvrir la fenêtre, saisir le nom",
  "severity": "majeur",
  "target": {"componentId": "SubmitOrderButton", "tag": "BUTTON", "role": "button",
             "rect": {"top": 450, "left": 620, "width": 140, "height": 40}},
  "tech": {"route": "/commandes/:id", "version": "1.4.2", "viewport": "1440x900"},
  "diagnostics": null,
  "hasShot": false
}
```

Un filtre par motif de texte est une **seconde** protection. Il ne rend pas une donnée anonyme.

Si le texte du testeur contient un e-mail ou ce qui ressemble à une clé, le prévenir et proposer de masquer. Ne pas modifier son texte en silence.

## 4. Options, décochées au départ

### Diagnostic temporaire

- Annoncer le but, le contenu, la durée et la destination avant d'activer.
- 60 secondes au plus, cinq entrées au plus, en mémoire seulement.
- Erreur : type et résumé filtré. Requête en échec : méthode, route générique, code, durée arrondie.
- Arrêt et effacement à l'expiration, à la fermeture, à l'annulation et au changement de compte. Retirer les écouteurs et remettre les fonctions d'origine.

### Capture

- La zone choisie, avec un peu de marge. L'écran complet demande une seconde case.
- Prévenir : `getDisplayMedia()` laisse choisir la surface et **ne masque rien**.
- L'appel doit suivre un geste de la personne. Cacher le formulaire pendant la prise.
- Arrêter toutes les pistes dans `finally`, même après un refus ou une erreur.
- Refus ou navigateur incompatible : continuer sans image.
- **Téléphones** : Safari iOS et les navigateurs Android ne capturent pas l'écran avec `getDisplayMedia()` ([caniuse](https://caniuse.com/mdn-api_mediadevices_getdisplaymedia), décembre 2026). La méthode peut exister et être rejetée : traiter l'erreur, pas seulement tester sa présence. Proposer alors « Joindre une capture » (`<input type="file" accept="image/*">`), aperçue et retirable comme les autres pièces, en prévenant que l'image entière sera jointe.

## 5. Points techniques difficiles

**Fenêtre native ouverte.** Un `<dialog>` modal passe au-dessus de tout et bloque le reste, quel que soit le `z-index`. Le module doit se placer **dans** la fenêtre ouverte, puis en ressortir.

```js
function replacer() {
  const ouvertes = document.querySelectorAll('dialog:modal');
  const parent = ouvertes[ouvertes.length - 1] ?? document.body;
  if (module.parentNode !== parent) parent.append(module);
}
new MutationObserver(replacer).observe(document.body,
  { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
```

Le dernier `<dialog>` du document n'est pas toujours celui du dessus : garder la pile si l'application en empile. Vérifier aussi qu'une fenêtre retirée du document n'emporte pas le module.

**Désigner sans déclencher.** Pendant le choix seulement, intercepter en phase de capture les événements de pointeur, de clic, d'envoi et de clavier. Appeler `preventDefault()` et `stopImmediatePropagation()`. Tout retirer en sortant.

**Autres accès.** Clavier : passer d'un élément à l'autre, valider, annuler, remonter au parent avec `Alt + ↑`. Doigt : toucher puis confirmer. La molette reste au défilement.

**Limites.** Pas d'accès aux cadres d'un autre site ni aux composants fermés. Le dire et permettre un retour sans élément. Message entre cadres : vérifier l'origine et le format.

**Affichage.** Tout texte stocké passe par `textContent`. Le Markdown exporté est échappé.

## 6. Garder et transmettre

**Local, par défaut.** Textes dans `localStorage`, images dans `IndexedDB`. Export : `retours.md`, `retours.json`, `images/`. Le navigateur n'a pas de fonction ZIP prête à l'emploi : sans bibliothèque déjà au projet (ou ajoutée après contrôle de sa licence), télécharger les fichiers un par un. Effacement après sept jours au plus, au changement de compte et par « Tout effacer ». Stockage plein : garder le texte à l'écran et le dire.

**Vers un serveur.** Envoi volontaire, compte vérifié, protection contre les requêtes d'un autre site, débit limité, mêmes champs autorisés revérifiés, type et taille des images contrôlés, séparation entre clients, suppression possible.

## 7. Recette

| ID | Essai | Attendu |
| --- | --- | --- |
| QA-01 | Désigner « Supprimer » ou « Payer » | Rien n'est exécuté |
| QA-02 | Ouvrir depuis une fenêtre native, puis la fermer | Module visible et utilisable, avant et après |
| QA-03 | L'élément choisi disparaît | Texte et repère gardés |
| QA-04 | Élargir la zone après avoir écrit | Texte gardé |
| QA-05 | Changer d'élément après avoir écrit | Texte gardé |
| QA-06 | Échap pendant le choix, puis dans le formulaire | Annule ; demande avant de perdre |
| QA-07 | Capture de zone, puis écran complet | Deux accords séparés, bon cadrage |
| QA-08 | Refuser la capture | Retour enregistré sans image, pistes arrêtées |
| QA-09 | Capture interdite ou absente (téléphone) | Message clair, image joignable, pas de blocage |
| QA-10 | Charger la page sans rien activer | Aucune fonction du navigateur remplacée, rien d'enregistré |
| QA-11 | Mettre de faux secrets dans la page, les champs et l'adresse | Absents de l'aperçu, du JSON, du Markdown et de l'archive |
| QA-12 | Écrire `<script>` dans le texte | Affiché, jamais exécuté |
| QA-13 | Écrire un e-mail ou une fausse clé | Avertissement, texte inchangé |
| QA-14 | Retirer une image, puis le diagnostic | Chacun disparaît seul |
| QA-15 | Laisser expirer, désactiver, changer de compte | Écoute arrêtée, données effacées |
| QA-16 | Profil sensible ou inconnu | Module désactivé |
| QA-17 | Stockage plein | Aucun texte perdu |
| QA-18 | Exporter, puis tout effacer | Archive lisible, plus rien en local |
| QA-19 | Tout faire au clavier, puis au téléphone | Parcours complet, focus rendu |

Un essai non joué reste « Non fait ». Un filtre testé sur de faux secrets ne prouve pas qu'aucune fuite n'est possible.
