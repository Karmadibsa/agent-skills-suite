# 26 — Écrans et états à prévoir

À charger pour un nouveau produit, un module ou un écran relié à des données. But : ne rien oublier, sans créer d'écrans inutiles. L'arbre des pages est dans `ux-forms-navigation`, fiche 14.

## 1. Partir du parcours

Écrire le chemin : arrivée → choix → action → résultat → suite. Puis poser quatre questions à chaque étape : et si c'est vide, si ça échoue, si la personne n'a pas le droit, si elle revient demain ? Les réponses donnent les états.

## 2. Liste de couverture

Pour chaque ligne : **prévu**, **sans objet** (raison) ou **manquant**. Dessiner seulement les lignes utiles, et combler les manquantes.

| Situation | La personne doit savoir | Et pouvoir |
| --- | --- | --- |
| Première visite, rien encore | À quoi sert l'endroit | Faire la première action |
| Aucun résultat | Ce qui a été cherché | Élargir ou effacer un filtre |
| Chargement | Que ça avance, au-delà de l'instant | Garder ses repères, annuler si c'est long |
| Données partielles ou anciennes | Ce qui manque, de quand ça date | Réessayer cette partie seule |
| Erreur de saisie | Où et comment corriger | Garder ce qui est déjà saisi |
| Erreur du service | Si l'action a eu lieu ou non | Réessayer sans la faire deux fois |
| Hors ligne | Ce qui reste disponible | Continuer ou reprendre au retour du réseau |
| Accès refusé | Ce qui est refusé, sans révéler de donnée privée | Demander l'accès, revenir |
| Session expirée | Pourquoi il faut se reconnecter | Revenir au même endroit ; brouillon gardé si ce n'est pas sensible |
| Page absente ou objet supprimé | Que l'adresse ne mène plus à rien | Chercher, aller au parent |
| Action destructive | L'objet exact et la conséquence | Annuler avant ou après |
| Succès | Ce qui a changé | Voir le résultat, poursuivre |
| Reprise | Où elle en était | Continuer ou recommencer |
| Contenu extrême | Rien n'est coupé sans moyen de lire | Lire un nom long, 0, 1 ou 1 000 éléments |

Session expirée : après une nouvelle connexion, retour seulement vers une adresse **interne** au site. Si c'est un autre compte qui se connecte, ne pas lui rendre le brouillon du précédent.

## 3. Choisir une ossature neutre

L'ossature dit où va l'information. Elle ne fixe ni couleurs ni style.

| Travail à faire | Ossature | Attention |
| --- | --- | --- |
| Comprendre puis agir une fois | Une colonne, une action, des preuves | Pas d'empilement de sections toutes pareilles |
| Trouver dans un ensemble | Recherche et filtres, liste, détail | Garder filtre et position au retour |
| Traiter une suite d'éléments | Liste à côté du détail | Sur téléphone : deux écrans |
| Suivre et décider | Ce qui demande une action, puis tendance, puis détail | Pas un mur d'indicateurs |
| Créer ou éditer | Document au centre, outils autour | État enregistré visible |
| Suivre des étapes liées | Étape, récapitulatif, retour | Inutile pour un formulaire court |
| Lire longtemps | Texte et sommaire | Largeur de lecture confortable |

**Coquille d'application** : garder stables le menu, le titre et l'emplacement des messages ; seul le contenu change. Après un changement de vue, mettre à jour le titre et placer le focus.

## 4. Comparer avant de peindre

Pour un nouvel écran important, esquisser **deux ou trois ossatures en gris**, avec les mêmes vrais contenus. Elles doivent changer l'ordre, le regroupement ou le premier geste, pas les couleurs. Dérouler la même tâche sur chacune à 1440 et 375 px, compter les gestes et les retours, choisir, noter pourquoi. Ensuite seulement, la direction artistique et la composition (fiche 22).

Une retouche locale n'a pas besoin de variantes.

## 5. Contrôle

Déclencher réellement chaque état prévu : couper le réseau, vider les données, retirer un droit, expirer la session, recharger. Un état dessiné mais jamais déclenché reste **Non fait**.

Fiche de pratique [N5], fondée sur les états déjà exigés par la suite et le retour d'usage de l'issue #257. À adapter au produit.
