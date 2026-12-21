# 01 — Fondamentaux de perception et de décision

Repères pour expliquer un choix, pas des lois à appliquer mécaniquement. Une étude de laboratoire donne une direction ; seul un essai avec le vrai public tranche. Perception des groupes et temps d'attente en détail : fiche 20.

| Repère | Ce qu'il dit | Ce qu'on en fait | À ne pas lui faire dire |
| --- | --- | --- | --- |
| **Fitts** (1954) [N2] | Une cible proche et grande s'atteint plus vite | Action près de l'objet concerné, zone d'appui plus large que le dessin | Que tout doit être énorme ou au bord de l'écran |
| **Hick-Hyman** (1952, 1953) [N2] | Choisir prend plus de temps quand les options équivalentes augmentent | Un choix recommandé, des options groupées, les rares à part | Que sept options est un maximum. Une liste connue et triée se parcourt bien |
| **Cowan** (2001) [N2] | On garde peu d'éléments nouveaux en tête, autour de quatre | Ne jamais faire retenir une information d'un écran à l'autre | Qu'un menu doit avoir quatre entrées : ce qui est visible n'a pas à être retenu |
| **Jakob** (Nielsen, 2000) [N3] | On attend ce qu'on connaît déjà ailleurs | Garder les conventions pour chercher, revenir, fermer, payer | Que tous les sites doivent se ressembler. L'originalité porte sur le contenu et la forme |
| **Tesler** [N3] | Une part de complexité ne disparaît pas, elle change de camp | Calculer, préremplir, reconnaître à la place de la personne | Qu'on peut décider sans le dire. Une valeur devinée reste visible et modifiable |
| **Gestalt** [N2] | Proche, semblable ou aligné se lit comme un groupe | Espacer avant d'encadrer ; titre plus près de son texte que du bloc précédent | Que chaque groupe a besoin d'une carte |
| **Doherty** (1982) [N3] | Sous 400 ms environ, le travail avec la machine reste fluide | Répondre tout de suite au geste, même si le résultat vient plus tard | Une durée d'animation |
| **Esthétique et facilité** (Kurosu et Kashimura, 1995) [N2] | Une interface plaisante paraît plus simple | Soigner la forme, puis vérifier la tâche | Qu'une belle page est utilisable |

## Tailles d'appui

- Exigence WCAG 2.2 AA : **24 × 24 px**, ou assez d'espace autour, avec les exceptions du critère 2.5.8 [N1].
- Actions principales au doigt : viser **44 px environ**, 48 dp sur Android [N3].
- Séparer une action destructive de l'action courante, par la place et par le mot.

## Attente

| Ce qui se passe | Réponse à l'écran |
| --- | --- |
| Geste | État pressé immédiat, autour de 100 ms |
| Réponse courte | Garder l'écran en place, sans clignotement de chargement |
| Attente perceptible | Dire ce qui charge ; squelette seulement si la forme du résultat est connue |
| Attente longue | Étape ou progression réelle, annulation, possibilité de continuer ailleurs |

Ne jamais allonger une attente pour montrer une animation.

## Contrôle

1. Quelle décision prend la personne sur cet écran ? Que doit-elle retenir ? Si la réponse n'est pas « rien », l'afficher.
2. L'option la plus fréquente est-elle la plus simple à atteindre ?
3. En réduisant la page à 25 %, les groupes se voient-ils encore ?
4. Citer un repère de cette fiche ne remplace pas une observation. Sans essai, écrire « hypothèse à vérifier ».
