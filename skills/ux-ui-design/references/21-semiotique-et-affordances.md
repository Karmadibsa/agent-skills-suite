---
title: Sémiotique, affordances et divulgation progressive
---

# Sémiotique, affordances et divulgation progressive

Ce qui n'a pas de signe clair demande un mode d'emploi ; ce qui affiche tout à la fois paralyse la lecture. Ce guide réunit la grammaire des signes (sémiotique) et la hiérarchie d'exposition (divulgation progressive).

## 1. Triade sémiotique appliquée à l'interface

Tout élément visuel transmet un sens selon trois registres (transposés de Peirce) :

| Registre | Mécanisme | Exemples justes en UI | Dérive fréquente à éviter |
|---|---|---|---|
| **Icône** *(ressemblance)* | L'image ressemble directement à l'objet ou au geste | Loupe = rechercher ; corbeille = supprimer ; cadenas = verrouillé | Cœur ou étoile utilisé à la fois pour « favoris », « note » et « recommandé » |
| **Indice** *(lien direct d'état)* | Signale une conséquence ou un état réel | Point coloré + texte = en ligne ; barre remplie = 64 % ; flèche = tri actif | Puce décorative sans état réel ni mise à jour dynamique |
| **Symbole** *(convention apprise)* | Repose sur un usage culturel stable | Trois traits = menu ; engrenage = réglages ; croix = fermer | Détourner une croix `×` pour « ajouter », ou le vert vif pour « supprimer » |

## 2. Affordances perçues (Don Norman)

- **Ce qui est cliquable le montre sans survol** : contraste, bordure ou remplissage franc, libellé d'action à l'infinitif ou soulignement sur les liens dans le texte.
- **Ce qui informe ne mime jamais un bouton** : une étiquette de statut, un compteur ou un mot-clé non cliquable n'adopte ni l'apparence d'un bouton ni le curseur `pointer`.
- **Règle d'unicité de signe** : à l'intérieur d'un même produit, fixer une grammaire unique — une seule couleur d'action primaire, une seule forme de lien, un seul jeu de couleurs/icônes d'état — et s'y tenir sur 100 % des écrans.

## 3. Divulgation progressive par défaut (3 étages)

Au lieu d'empiler réglages, statistiques secondaires et explications longues au premier niveau :

1. **Étage 1 (visible par défaut)** : titre, valeur ou tâche n° 1 et au plus **4 à 5 choix/blocs essentiels** pour décider ou agir maintenant.
2. **Étage 2 (dépliable à la demande)** : détails techniques, filtres avancés, explication méthodologique ou historique rangés dans un `<details>`, un panneau ou un tiroir contextuel.
3. **Étage 3 (réglages rares)** : configuration ponctuelle ou options expertes déplacées dans une page ou section dédiée.

**Exception** : ne jamais cacher dans un panneau replié une contrainte bloquante, un coût ou une confirmation destructive.

## Contre-exemples à corriger

- **Puce statique « Nouveau » en forme de bouton bleu** sur une ligne non cliquable : trompe l'affordance.
- **Écran d'accueil affichant 14 réglages, 6 badges et 3 paragraphes d'aide** sans `<details>` ni onglets : brise la divulgation progressive.
- **Même icône de flèche** utilisée à la fois pour « trier », « déplier » et « ouvrir un lien externe ».
