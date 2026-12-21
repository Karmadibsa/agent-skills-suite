# 10 — Navigation, listes, tableaux de tâches et états

Choisir le type de navigation : fiche 12. Construire et tester l'arborescence : fiche 14. Tableaux de bord : `ux-dataviz-admin`, fiche 09. Les nombres sont des repères [N3], pas des limites.

## 1. Savoir où l'on est

- Le menu montre la page courante autrement que par la seule couleur, avec `aria-current="page"`.
- Le titre de la page reprend le mot du menu.
- Un sujet par page. Une page peut avoir plusieurs actions, une seule domine.
- Un chemin (« Projets › Atelier › Règles ») aide dès que l'on arrive en profondeur ou par la recherche.
- Un onglet découpe **un même objet**. Il ne remplace pas le menu.
- Trois barres fixes empilées mangent l'écran : fusionner.
- Regrouper par tâche plutôt que d'ajouter un niveau. Une arborescence un peu plus profonde avec des noms clairs vaut mieux qu'un menu géant.

### Menu latéral repliable

- Replié : une icône par groupe, avec un nom accessible et visible au survol **et** au focus. Icônes ambiguës : ne pas replier.
- Garder l'état choisi. Un raccourci comme `Ctrl/Cmd + B` est possible s'il ne gêne pas un éditeur de texte.
- Compte et déconnexion au même endroit. « Voir le site » pour l'administration d'un site public.
- Pas de barre du haut si le menu porte déjà tout (retour LunAndRun, novembre 2026).
- Téléphone : barre du bas pour trois à cinq espaces fréquents, panneau pour le reste.

## 2. Page, panneau ou fenêtre

| Besoin | Support |
| --- | --- |
| Consulter ou modifier vite sans perdre la liste | Panneau latéral |
| Décision courte qui bloque la suite | Fenêtre |
| Formulaire long, adresse à partager, travail à reprendre | Page |
| Plusieurs étapes dépendantes | Page ou parcours guidé |
| Réglage d'un seul élément | Sur place, ou petit panneau attaché |

- Jamais fenêtre sur fenêtre. Remplacer le contenu, ou passer à une page.
- Fermeture : Échap, bouton nommé, retour du focus au point de départ. Saisie en cours : la garder ou demander.
- Fond immobile pendant qu'une fenêtre est ouverte. Une seule zone défile.
- Sur téléphone, le bouton Retour ferme le panneau au lieu de quitter la page.

## 3. Listes

- Montrer ce qui sert à **reconnaître** et à **choisir**. Le reste est dans le détail.
- L'action fréquente est visible. Les autres dans un menu « Plus d'actions », accessible au doigt et au clavier, pas seulement au survol.
- Sélection multiple seulement si une action en lot existe.
- Après suppression : dire ce qui a disparu, permettre d'annuler, placer le focus sur l'élément voisin.
- Au retour d'une fiche : même filtre, même tri, même position.

### Filtres

1. Recherche, puis les filtres les plus utilisés. Les autres derrière « Filtres ».
2. Afficher les filtres actifs, chacun retirable, avec « Tout effacer ».
3. Le nombre de résultats se met à jour et s'annonce.
4. Compteur par option si le calcul est fiable et rapide.
5. **Zéro résultat** : rappeler la recherche, proposer d'enlever le filtre le plus restrictif.
6. Garder l'état dans l'adresse, sauf donnée personnelle.
7. Recherche à la frappe : attendre une courte pause, ignorer une réponse dépassée.

## 4. Tableau de tâches en colonnes

Utile quand la **progression** compte. Pour dates ou priorités seules, une liste ou un calendrier suffit.

- Les colonnes viennent du vrai travail de l'équipe. Si deux colonnes ne se distinguent pas, les fusionner.
- Une carte : titre, puis une ou deux informations qui aident à décider. Pas la fiche entière.
- Le nombre en tête de colonne ; une limite de travail en cours seulement si l'équipe l'a choisie.
- **Déplacer sans glisser** : menu « Déplacer vers » sur chaque carte, utilisable au clavier et au doigt [N1, critère 2.5.7]. Annoncer la nouvelle place.
- Pendant le déplacement : emplacement visible, Échap annule. En cas d'échec, la carte revient et on dit pourquoi.
- Colonnes distinctes du fond de page. Beaucoup de colonnes : défilement horizontal dans le tableau, pas dans la page.
- Téléphone : une colonne à la fois avec un sélecteur, ou une liste groupée.

## 5. États d'un objet

- Quelques états qui s'excluent, avec les mots du métier : « À relire » plutôt que « PENDING_REVIEW ».
- **Un mot suffit souvent.** Une couleur aide à balayer, une forme aide si les états se ressemblent. La couleur jamais seule [N1, critère 1.4.1].
- Montrer les passages permis depuis l'état actuel. Une action attendue mais impossible reste visible avec sa raison.
- Dire qui a changé l'état et quand, si plusieurs personnes travaillent.
- Un état se distingue d'un bouton et d'un filtre par sa forme.
- Un même état garde le même nom et la même couleur partout.

Décrire les passages avant de dessiner : `api-data-architecture`, fiche 06.

## 6. Mots simples

- Un seul nom par objet. Ne pas alterner « dossier », « projet » et « espace ».
- Pas de vocabulaire interne : instance, synchronisation du cache, charge utile.
- Dire l'action et l'objet : « Archiver le devis ».
- Aide avec un exemple : « Ex. : 1 250 € TTC ».

## 7. Personnaliser sans perdre

Une bonne disposition par défaut vaut mieux qu'un écran vide à configurer. Proposer seulement ce qui répond à un usage : thème, densité, favoris, colonnes, vues enregistrées. Garder le choix. Prévoir « Rétablir l'affichage par défaut ». Aucune option ne doit casser le contraste ou la lecture.

## 8. Contrôle

1. En arrivant par un lien direct, sait-on où l'on est et comment revenir ?
2. Filtrer, ouvrir, revenir : tout est-il conservé ?
3. Déplacer une tâche et fermer un panneau au clavier, puis au doigt.
4. Zéro, un et mille éléments ; titre très long ; droit retiré.
5. États lisibles en niveaux de gris.
6. Bouton Retour du téléphone et du navigateur essayés.
