# Profil utilisateur — Préférences durables du projet

## Direction artistique & identité
- **Direction retenue :** **Galerie d'Épreuve — Édition Startup** (mur d'atelier obsidienne `#080D10`, plateau clair surélevé `#F5F3EE` / `#FFFFFF`, accent signal `#C82323`, repère laiton `#EAB86B`).
- **Typographie :** mix assumé `Fraunces` (titres d'affichage) × `JetBrains Mono` (code, repères, index et compteurs tabulaires) × `Atkinson Hyperlegible` (corps de texte).
- **Contraste & accessibilité :** WCAG 2.2 AA strict (`4.5:1` texte courant, `3:1` grands titres et composants), focus clavier net, zéro dépendance externe, polices auto-hébergées (`SIL OFL 1.1`).

## Ouverture & structure des pages
- **Premier écran (`100dvh`) :** centré, impactant, sans faire dépasser la section suivante dans le bas de l'ouverture ; mot-clé typographique nu (ex. `[penser]` sans boîte/cartouche jaune derrière).
- **Actions immédiates en haut de page :** proposer directement dès l'ouverture **1)** la commande d'installation CLI et **2)** le prompt complet « Laisser l'IA tout faire » copiable en un clic.
- **Pédagogie sans sur-explication :** montrer visuellement plutôt que justifier par un bloc de texte bavard :
  - un TL;DR limpide (« c'est quoi / comment ça marche ») en défilement horizontal épinglé ;
  - un comparatif visuel **Avant / Après** plein cadre, avec repères directs sur les défauts (`Sans suite`), puis transformation au défilement (`Avec suite`) — **sans** bloc de code minimisé gadget ni colonne explicative redondante.

## Mouvement & dynamisme
- Transition de vue automatique entre les pages de la vitrine. Conserver un repère au retour. Entrée en cascade automatique à la première découverte d’un petit groupe éditorial. Filtres, actions, erreurs et données restent immédiats. Respecter le mouvement réduit.
- **Site vivant et réactif :** animations fluides et utiles (`pinned-horizontal-scroll`, `number-ticker` animant `24` et `73` à l'entrée, `scroll-reveal` chorégraphié GPU, micro-interactions tactiles, palette `⌘K`, barre de progression de lecture).
- **Séquence d'ouverture startup :** ample (`~1 900 ms`), **sans bouton « Passer » visible**, interruptible silencieusement au clavier (`Escape`) ou au clic, jouée une fois par session et totalement coupée sous `prefers-reduced-motion: reduce`.

## Composants & chantiers à venir
- **Composants :** 100 % démos vivantes portant directement le thème du site (`tokens.css` & `demo.css` alignés Galerie Startup), zéro capture d'écran figée, zéro sélecteur de pastilles de couleur.
- **Chantier ultérieur validé :** page dédiée **Avant / Après** comparant de vrais écrans produits sur mêmes prompts avec et sans `agent-skills-suite`.
