# 18 — Socle positif d'excellence et commandes d'action

Règle [EXC-01] du registre 00B. L'anti-slop évite le mauvais ; cette fiche vise le remarquable : intention claire, justesse d'usage, identité assumée et qualité d'exécution, sans confusion entre simplicité et pauvreté.

## 1. Huit principes internes obligatoires (issus d'Apple HIG)

> **Statut :** décision interne obligatoire de la suite [N5] (pas une preuve scientifique [N2] ni une norme légale [N1]). Ils s'appliquent à **toutes les plateformes** (web, desktop, Android, iOS, CLI) sans jamais imposer le style visuel d'Apple.

| Principe | Intention | Critère vérifiable | Contre-exemple |
| --- | --- | --- | --- |
| **Purpose (Finalité)** | Chaque écran et élément répond à un besoin réel de l'utilisateur | L'action n° 1 de la page se nomme en une phrase | Bloc ou métrique ajouté « pour remplir » |
| **Agency (Maîtrise)** | L'utilisateur reste aux commandes et garde le droit à l'erreur | Annuler, revenir en arrière, confirmer une action irréversible | Action automatique sans contrôle ou suppression directe sans filet |
| **Responsibility (Responsabilité)** | Vie privée, sécurité et honnêteté dès la conception | Minimisation des données, zéro urgence fabriquée, zéro dark pattern | Collecte superflue ou case pré-cochée |
| **Familiarity (Familiarité)** | S'appuyer sur les conventions comprises sans apprentissage inutile | Libellés explicites, raccourcis attendus, navigation prévisible | Réinventer un contrôle standard pour paraître original |
| **Flexibility (Flexibilité)** | S'adapter aux contextes, tailles d'écran, saisies et capacités | Clavier complet, 320–1920 px, mouvement réduit, thèmes clair/sombre | Interface figée sur un seul viewport ou souris seule |
| **Simplicity (Simplicité)** | Juste assez : réduire le bruit sans cacher ce qui sert à agir | Un parcours principal dégagé, options avancées repliées au second plan | Minimalisme vide qui oblige à chercher les fonctions essentielles |
| **Craft (Soin d'exécution)** | Cohérence des alignements, états limites, micro-détails et durabilité | Zéro débordement, états vides/erreur soignés, tokens cohérents | Démo propre en données idéales qui casse sur un texte long |
| **Delight (Juste plaisir)** | Émotion et satisfaction au service du produit, jamais gratuits | Réaction tactile nette, micro-détail lié au métier | Confettis ou animations lentes sur une tâche urgente |

## 2. Neuf piliers positifs et arbitrages

1. **Utilité** · 2. **Clarté** · 3. **Fluidité** · 4. **Esthétique** · 5. **Identité** · 6. **Émotion** · 7. **Inclusion** · 8. **Confiance** · 9. **Finition**.  
Arbitrages explicites : en mode `opérer`, densité utile et fluidité priment sur l'effet visuel ; en mode `persuader` ou `exposer`, identité et émotion peuvent occuper l'avant-scène tout en respectant [ACC-01]..[ACC-06] [N1].  
Référentiel complémentaire : **ISO 9241-210:2019** (démarche centrée sur l'humain : comprendre utilisateurs/tâches/contextes, impliquer, itérer sur évaluation réelle — norme volontaire [N3]).

## 3. Quatre commandes d'action nommées

Quand l'utilisateur demande d'ajuster une interface avec l'une de ces quatre intentions, appliquer le protocole correspondant (sans refaire toute l'architecture sauf demande) :

| Commande | Ce qu'on change | Garde-fou | Critère de fin |
| --- | --- | --- | --- |
| **`plus audacieux`** | Accentuer le contraste d'échelle typographique, choisir une composition asymétrique ou un bloc couleur plein bord, supprimer les cartes prudentes, ancrer une vraie démonstration en ouverture | Garder l'accessibilité [N1] et une seule audace (fiche 16 §1.1) | Différence nette sur la capture avant/après ; mode cohérent |
| **`plus calme`** | Ramener en surface neutre, remplacer les badges/couleurs concurrentes par des filets 1 px, alléger les animations (≤ 200 ms), renforcer les alignements | Ne pas effacer la hiérarchie ni cacher l'action principale | Charge visuelle réduite, lecture fluide, zéro signal fort `slop_check` |
| **`épurer`** | Supprimer tout élément qui ne porte ni action ni information (sur-titres, cartes imbriquées, ombres redondantes, textes creux) | Ne pas supprimer d'état d'erreur, de libellé ou de repère utile | Chaque bloc restant se justifie par une tâche utilisateur |
| **`finition`** | Aligner les rayons concentriques, corriger micro-typographie (`tabular-nums` en colonne, interlignes), états hover/focus/disabled, contrastes et repli mobile 320–375 px | Ne pas changer de direction artistique ni ajouter de section | Zéro constat `code_check` fort et zéro défaut sur captures 1440/375 px |

## 4. Sources et crédits

- Principes Apple HIG / WWDC26 (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight) — adoption interne [N5].
- ISO 9241-210:2019 — Ergonomie de l'interaction homme-système, conception centrée sur l'opérateur humain (https://www.iso.org/standard/77520.html) [N3, norme volontaire].
- Commandes d'action inspirées d'Impeccable (Paul Bakaus, Apache 2.0), protocoles rédigés pour la suite.
