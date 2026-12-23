# 11 — Formulaires, fenêtres et densité

Exemple à manipuler : [brouillon de titre](../assets/exemples/brouillon.html), avec annulation, erreur, envoi interrompu et reprise. Données fictives ; revoir le stockage avant toute réutilisation.

## 1. Avant de dessiner

Pour chaque champ : à quoi sert-il, qui l'utilise, peut-on le déduire ou le demander plus tard ? Sans réponse, le retirer. Chaque champ de moins aide plus que n'importe quelle mise en page.

## 2. Choisir le champ

| Réponse attendue | Champ | Attention |
| --- | --- | --- |
| Effet immédiat, oui ou non | Interrupteur | Pas si un bouton « Enregistrer » suit : case à cocher |
| Accord ou option | Case à cocher | Jamais précochée pour un consentement |
| Un choix parmi quelques-uns | Boutons radio visibles | Aucun choisi d'avance si l'erreur coûte cher |
| Un choix dans une liste connue | Liste native | Fiable au téléphone |
| Un choix parmi beaucoup | Champ avec recherche | Clavier, aucun résultat, faute de frappe |
| Plusieurs choix | Cases, ou recherche avec choix retirables | Dire combien sont choisis |
| Quantité | Champ texte `inputmode="numeric"`, boutons + et − si petit nombre | `type="number"` seulement pour une vraie quantité |
| Montant | Champ `inputmode="decimal"` | Accepter virgule, point et espace |
| Valeur approximative | Curseur, avec la valeur affichée et saisissable | Jamais seul pour une valeur exacte |
| Date connue, comme une naissance | Trois champs ou saisie libre | Pas de calendrier à remonter sur quarante ans |
| Date à choisir | Calendrier, et saisie au clavier | Dire les jours indisponibles |
| Code reçu | Un seul champ, `autocomplete="one-time-code"` | Coller doit marcher |

Le nombre d'options n'est qu'un indice : la familiarité et la longueur des textes comptent autant.

### Règles communes

- Libellé toujours visible, relié au champ. Un exemple gris dans le champ n'est pas un libellé [N1].
- Dire ce qui est facultatif, ou ce qui est obligatoire, de façon constante.
- `autocomplete` sur les données personnelles [N1, critère 1.3.5].
- Largeur du champ proche de la réponse attendue.
- Une colonne. Deux champs côte à côte seulement s'ils vont ensemble, comme code postal et ville.
- Valeur devinée : visible et modifiable.
- Accepter les formats réels, puis nettoyer soi-même espaces et tirets.
- Coller toujours permis.

**Garder les éléments natifs par défaut.** Si la marque impose une liste maison, améliorer l'élément natif, suivre le [modèle WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/) correspondant et tester clavier, lecteur d'écran et envoi réel. Styler une liste native fermée ne change pas sa liste ouverte : prévenir le propriétaire.

## 3. Erreurs

1. Ne rien signaler pendant une première saisie.
2. Vérifier en quittant le champ, si un contrôle précoce aide vraiment.
3. Une fois l'erreur affichée, la retirer dès que la saisie devient correcte.
4. À l'envoi : garder toutes les valeurs, aller à la première erreur, et lister les erreurs si le formulaire est long.
5. Écrire la correction : « Ajoutez l'année, par exemple 2026 », pas « Format invalide ».
6. Relier le message au champ : `aria-describedby`, `aria-invalid="true"`.
7. Bouton d'envoi actif : au clic, il explique ce qui manque.

**Échec du réseau** : dire si l'envoi est passé ou non. Empêcher le double envoi côté serveur, pas seulement en grisant le bouton. Brouillon local : jamais pour une donnée sensible sans l'accord de la personne.

## 4. Plusieurs étapes

Utile quand les réponses changent la suite, ou quand une étape demande de chercher un document. Inutile pour un formulaire court.

- Dire où l'on en est et ce qui reste. Revenir ne perd rien.
- Boutons au même endroit d'une étape à l'autre.
- Récapitulatif avant un engagement, avec « Modifier » à chaque partie.
- Fin : ce qui est fait, puis les deux ou trois suites utiles. Pas une relecture complète (retour LunAndRun, novembre 2026).

## 5. Fenêtre stable

- Élément `<dialog>` ouvert avec `showModal()`, titre relié, focus placé puis rendu, Échap.
- Même largeur d'une étape à l'autre. Hauteur minimale pour éviter les sauts, sans fixer une hauteur qui coupe le texte.
- Points de départ : 440 px pour une question, 560 à 640 px pour un formulaire, plus large pour comparer.
- En-tête et boutons visibles, contenu qui défile. À fort zoom ou clavier ouvert, **tout défile** plutôt que de cacher les champs.
- Téléphone : panneau du bas pour une action courte, plein écran pour un formulaire. Pas de conversion automatique.
- Clic à côté : ne ferme pas une fenêtre qui contient une saisie.

## 6. Dense sans être encombré

La densité vient des données utiles. L'encombrement vient des cadres, des répétitions et des alignements hésitants.

- Regrouper par proximité et alignement. Filets seulement où l'œil se perd.
- Fusionner ce qui se lit ensemble : nom, puis précision dessous.
- Unité dans l'en-tête, pas à chaque ligne.
- Actions rares dans un menu.
- Panneaux repliables quand le travail demande toute la largeur.
- Texte de 12 px au minimum. Compact ne veut pas dire illisible.
- Deux densités si les usages diffèrent vraiment : lecture confortable, traitement en série.

## 7. Contrôle

1. Remplir au clavier seul, puis au téléphone, clavier ouvert.
2. Envoyer vide, avec une erreur, deux fois de suite, puis sans réseau.
3. Recharger et revenir en arrière en cours de saisie.
4. Nom très long, accents, valeurs collées avec des espaces.
5. Fenêtre : focus à l'entrée et à la sortie, étapes stables, zoom à 200 %.
6. Lecteur d'écran sur une erreur et une confirmation. Sinon « Non fait ».
