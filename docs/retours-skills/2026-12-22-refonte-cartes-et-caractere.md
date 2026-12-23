# Retour d'expérience — refonte d'une application de suivi (22 décembre 2026)

Contexte : refonte réelle d'une application existante avec les 28 skills installés. Retour du propriétaire : « pas mal », mais peu de progrès visible et beaucoup de cartes. Statut : **appliqué**, à rejouer sur un projet réel.

| Constat | Cause | Correction |
| --- | --- | --- |
| Trop de cartes | S18 n'était contrôlée qu'à la main | `slop_check.mjs` compte les blocs encadrés, leur imbrication et la part de texte enfermée ; fiche 07 §6 : pas de carte par défaut, et quoi mettre à la place |
| Page correcte mais banale | Les outils cherchent des défauts | Question obligatoire « Cet écran est-il mémorable, et pourquoi ? » (`ux-ui-design`, `design-excellence-review`) |
| Direction artistique bloquée par la charte | Le skill n'expliquait pas quoi changer | « Charte existante, rendu banal » : ce qu'on garde, ce qu'on change, ce qu'on demande |
| 116 points illisibles | Une ligne de code comptait pour un constat | Causes regroupées, cinq au plus, usage avant décor ; `--tout` pour le détail |
| 2 fausses alertes fortes | Titres focalisés par programme pris pour des commandes (K10) | Titres à `tabindex="-1"` reconnus ; anneau global pris en compte |
| Introduction répétée | Bloc commun de près de 300 mots | Ramené à moins de 190 mots, à lire une fois par session |

À garder : jouer chaque trajet dans les deux sens et l'interrompre ; séparer « Exécuté » et « Lu dans le code ».

**Limite** : aucun essai comparé ne montre encore que ces changements donnent de meilleurs écrans.
