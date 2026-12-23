# 11 — Illustrations d'objets et règle de métaphore fidèle

Objectif : quand une interface utilise des objets dessinés (autocollants, icônes éditoriales, badges) ou imite un objet réel ou numérique connu, éviter le rendu « enfantin », le gadget et l'objet méconnaissable.

## 1. Illustrations d'objets (registre adulte, lisibilité à 48 px) [N3, N6]

### Fidélité et lisibilité
- **Silhouette juste d'abord** : l'objet doit se reconnaître par sa forme extérieure et **2 ou 3 détails identifiants** réels (ex. un appareil photo, un contrôleur précis), jamais une caricature générique.
- **Test des `48 px`** : chaque objet reste reconnaissable réduit à `48 px` sans son nom écrit.
- **Zéro logo réel** : ne dessiner aucune marque commerciale tierce ; inventer des visuels fictifs crédibles pour cartes, pochettes ou écrans.

### Curseur « ludique enfantin » → « ludique adulte »
Si le rendu paraît trop jouet ou puéril :
- passer d'un contour noir épais continu à un **trait fin ou absent** ;
- limiter chaque objet à **2–4 couleurs** en aplats tenus (pas de saturation partout) ;
- varier les **supports** (découpe franche, badge rond, timbre, écusson, deux encres) et ménager un **grand écart de tailles** (jamais `> 3` objets dans le même style) ;
- retirer les objets « gadget » purement décoratifs et les rondeurs uniformes.

### Méthode obligatoire : planche d'objets avant la pose
Dessiner **tous les objets côte à côte sur une même planche** (à l'échelle 48 px et à taille réelle) et la faire valider par le propriétaire **avant** de les disposer dans la page.

### Relire un dessin ou une vue de produit : six questions [N5]
Regarder l'image à sa taille d'affichage. Un « non » se corrige ou s'explique (l'aplat voulu est un choix valable s'il vaut pour toute la série).

1. **Lumière** : vient-elle du même côté partout, avec une ombre de contact là où l'objet touche une surface ?
2. **Matière** : reconnaît-on du papier, du métal, du verre, ou tout est-il le même plastique ?
3. **Trois échelles** : silhouette, parties, petits détails (couture, vis, graduation) ?
4. **Cadre** : l'image remplit-elle sa place, ou flotte-t-elle, petite, dans un grand vide ?
5. **Un point fort** : l'œil sait-il où se poser d'abord ?
6. **Même main** : traits, rayons, couleurs et lumière s'accordent-ils avec les autres visuels de la page ?

Vue de produit : montrer un écran de travail crédible (navigation, plusieurs lignes de données plausibles, un élément sélectionné), étiqueté « exemple » si les données sont fictives.

## 2. Règle « Métaphore fidèle » [N2, N3]

Quand un composant ou une vue imite un objet connu du quotidien ou de l'informatique (terminal, fenêtre système, ticket, fiche carton, lecteur audio), **les codes qui le font reconnaître en 3 secondes passent avant la charte décorative du site** (loi de Jakob, modèles mentaux).

### Exemple de référence : terminal factice accessible (`dialog`)
- **Codes visuels obligatoires** : fenêtre moderne avec barre et onglet, police à chasse fixe du système, invite crédible (`utilisateur@hôte:~$`), curseur bloc visible, commande tapée qui reste affichée et réponses/erreurs dans le ton d'un shell.
- **Navigation et accessibilité** : `role="log"`, annonce claire pour lecteurs d'écran, raccourcis attendus (`Tab`, `↑` `↓`, `Ctrl+L`, `Ctrl+C`), boutons/suggestions cliquables au doigt sans clavier physique, et **aucune vraie exécution système**.

## 3. Sources et crédits

- Grille de relecture : idée reformulée de Taste Skill (https://github.com/Leonxlnx/taste-skill, MIT, lu le 22 décembre 2026), aucun texte repris.
