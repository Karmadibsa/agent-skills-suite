---
title: Sémiotique, affordances, modèles mentaux et divulgation progressive
issues: "#101"
---

# 21 — Sémiotique, affordances, modèles mentaux et divulgation progressive

Ce qui n'a pas de signe clair demande un mode d'emploi ; ce qui affiche tout à la fois paralyse la lecture. Ce guide réunit la grammaire des signes (sémiotique), les modèles mentaux et signifiants (`#101`) et la hiérarchie d'exposition (divulgation progressive).

## 1. Triade sémiotique appliquée à l'interface

Tout élément visuel transmet un sens selon trois registres (transposés de Peirce) :

| Registre | Mécanisme | Exemples justes en UI | Dérive fréquente à éviter |
|---|---|---|---|
| **Icône** *(ressemblance)* | L'image ressemble directement à l'objet ou au geste | Loupe = rechercher ; corbeille = supprimer ; cadenas = verrouillé | Cœur ou étoile utilisé à la fois pour « favoris », « note » et « recommandé » |
| **Indice** *(lien direct d'état)* | Signale une conséquence ou un état réel | Point coloré + texte = en ligne ; barre remplie = 64 % ; flèche = tri actif | Puce décorative sans état réel ni mise à jour dynamique |
| **Symbole** *(convention apprise)* | Repose sur un usage culturel stable | Trois traits = menu ; engrenage = réglages ; croix = fermer | Détourner une croix `×` pour « ajouter », ou le vert vif pour « supprimer » |

## 2. Modèles mentaux, signifiants & gouffres d'interaction (`[MOD-01..03]`, `#101`)

D'après Don Norman (*The Design of Everyday Things*, notice `[N2]/[N3]`) : l'utilisateur se construit un **modèle mental** uniquement depuis l'**image du système** affichée à l'écran, jamais depuis l'architecture interne du code.

- **[MOD-01] Alignement sur le modèle mental utilisateur** [N3] : représenter concepts, objets et conséquences selon la logique métier de la personne (« brouillon local vs dossier envoyé », « solde disponible vs opérations en attente »), et expliquer explicitement toute différence inattendue (ex. synchronisation différée hors ligne) plutôt que laisser deviner.
- **[MOD-02] Signifiants explicites (*signifiers*) & correspondance naturelle (*mapping*)** [N2, N3] : distinguer la possibilité d'action (affordance) du **signe qui indique où et comment agir** :
  - ce qui est cliquable le montre sans survol (contraste, bordure, remplissage, soulignement) ; ce qui informe ne mime jamais un bouton ni le curseur `pointer` ;
  - placer chaque commande près de ce qu'elle modifie (ex. filtre au-dessus de sa liste, bouton *Enregistrer la section* dans la section, tri sur l'en-tête de colonne) ;
  - fixer une grammaire unique de couleurs/icônes/liens sur 100 % du produit (`S27`).
- **[MOD-03] Réduire les deux gouffres de Norman** [N2, N3] :
  - **Gouffre d'exécution** *(que puis-je faire ?)* → rendre l'action suivante et ses contraintes (formats acceptés, limites) visibles avant le clic ;
  - **Gouffre d'évaluation** *(que vient-il de se passer ?)* → afficher un retour d'état immédiat, honnête et compréhensible après chaque geste (en cours, réussi avec portée, échec récupérable).

## 3. Divulgation progressive par défaut (3 étages)

Au lieu d'empiler réglages, statistiques secondaires et explications longues au premier niveau :

1. **Étage 1 (visible par défaut)** : titre, valeur ou tâche n° 1 et au plus **4 à 5 choix/blocs essentiels** pour décider ou agir maintenant.
2. **Étage 2 (dépliable à la demande)** : détails techniques, filtres avancés, explication méthodologique ou historique rangés dans un `<details>`, un panneau ou un tiroir contextuel.
3. **Étage 3 (réglages rares)** : configuration ponctuelle ou options expertes déplacées dans une page ou section dédiée.

**Exception** : ne jamais cacher dans un panneau replié une contrainte bloquante, un coût ou une confirmation destructive.

## 4. Test des 5 secondes sur les interactions ludiques [N3]

Si une métaphore ou interaction ludique sert à porter une information utile (ex. tampon à appliquer soi-même pour révéler une compétence), appliquer le test des 5 secondes :
- si le visiteur ne comprend pas sans explication, ou si l'information essentielle reste cachée tant qu'on n'a pas agi, remplacer par une forme connue immédiatement lisible (liste cochée avec repère d'où c'est fait, étiquette d'état) ;
- **le jeu s'ajoute par-dessus une information déjà lisible, jamais à sa place**.

## 5. Gabarit concret — Page de liens (« link in bio » / rencontre) [N3]

Pour une page de liens destinée au téléphone (salon, QR code, bio) plutôt qu'une série de pastilles penchées et ambiguës :
1. **Grammaire en trois signes sur chaque ligne** : l'**icône** dit *quoi* (CV, LinkedIn, mail, téléchargement), le **texte** dit *pourquoi*, et le **signe à droite** annonce ce qui va se passer (`↗` autre site, `↓` téléchargement, `→` ouvrir/copier).
2. **Hiérarchie tactile nette** : les 2 actions principales en grandes tuiles avec une vraie affordance de bouton (arête basse foncée qui s'enfonce au toucher) plutôt que des badges plats.
3. **Tenue sur un écran de téléphone** (`375×664` sans défilement obligé), QR code affichable en plein écran pour le partage en personne, et fiche vCard n'incluant pas le numéro de téléphone si le propriétaire le refuse.

Gabarit prêt à adapter : `assets/gabarits/page-liens-rencontre.html`.

## Contre-exemples & recette

- **À rejeter** : puce statique « Nouveau » stylée comme un bouton ; même flèche pour « trier », « déplier » et « lien externe » ; écran accueillant 14 réglages sans étage 2 ; carte bancaire affichant un total caché derrière un onglet.
- **Recette** : montrer un écran `5 s` à une personne neuve et vérifier qu'elle identifie ce qu'elle peut faire (`MOD-03` exécution) puis l'effet exact après action (`MOD-03` évaluation) sans poser de question.
