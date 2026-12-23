# 01 — Utilisateurs, stories, critères et parcours

Du besoin observé au critère testable. Gabarits à copier : `assets/gabarits/brief.md` (besoins et preuves), `story.md`, `page.md`. Les exemples de cette fiche sont **fictifs** : ne jamais les recopier dans un projet.

## 1. Utilisateurs et preuves

- **Séparer le propriétaire et les utilisateurs.** Ce que dit le propriétaire est une demande ou une hypothèse sur les usages, pas une observation.
- **Décrire un comportement, pas un portrait** : situation, but, fréquence, matériel, contrainte, ce qui bloque. Ni âge, ni prénom, ni citation inventés (Cooper, NN/g) [N3].
- **1 à 3 profils**, dont un principal. En ajouter un seulement si ses besoins changent une décision.
- **Noter la provenance** : entretien, observation, donnée réelle ou document, avec la date. Sans source : `[N6] hypothèse`, et la manière de la vérifier. Une simulation par IA reste une hypothèse.
- Aucun utilisateur disponible : le dire, continuer avec des hypothèses réversibles, prévoir la vérification. Méthode : fiche 08 de `project-discovery-validation`.

Le **Job-To-Be-Done** décrit le progrès recherché sans parler d'interface : « Quand [situation], je veux [progrès], afin de [bénéfice] ». La **story** décrit une capacité du produit : « En tant que [acteur], je veux [action], afin de [bénéfice] ». Ce sont deux formats différents.

## 2. Stories

Une story apporte quelque chose à quelqu'un et se vérifie de bout en bout. Une tâche technique (migration, mise à jour, nettoyage) reste une tâche : ne pas la déguiser en story.

Relecture INVEST (Bill Wake, 2003) [N3] : indépendante autant que possible, négociable, utile, estimable, petite, testable. C'est une aide à la relecture : une dépendance réelle se note, elle ne se cache pas.

Une story trop grosse se coupe par règle, par variante ou par étape du parcours, jamais par couche technique. La story est la **tranche complète** ; elle se découpe ensuite en lots d'un seul skill (fiche 04).

## 3. Critères et scénarios

Un critère se tranche par oui ou non, sur un résultat observable. Un chiffre est utile s'il change la décision ; sinon le résultat suffit. « Simple », « rapide » ou « intuitif » ne sont pas des critères.

Pour préparer une story, lister ses **règles**, un **exemple** par règle et les **questions** restantes (*Example Mapping*). Beaucoup de règles : couper la story. Beaucoup de questions : elle n'est pas prête.

**Couvrir le risque, pas un quota.** Écrire le cas nominal, puis les échecs et variantes plausibles : règle violée, droit refusé, réseau coupé, double envoi, donnée absente. Une story sans risque particulier peut n'avoir qu'un scénario ; une story d'argent ou de données sensibles en demande davantage.

Format Étant donné / Quand / Alors (Dan North) quand il clarifie ; une liste de critères convient aussi. Décrire ce qui s'observe, jamais le code.

```gherkin
# language: fr
# Exemple fictif : prêt d'outils entre voisins
Fonctionnalité: US-01 Emprunter un outil

  Scénario: US-01.AC1 demande acceptée
    Étant donné un voisin qui a 1 outil en cours de prêt
    Quand il demande une perceuse disponible
    Alors la demande apparaît chez le prêteur avec la date de retour

  Scénario: US-01.AC2 limite atteinte (RM-01)
    Étant donné un voisin qui a déjà 2 outils en cours de prêt
    Quand il demande une perceuse
    Alors la demande est refusée et la limite de 2 outils est expliquée
    Et aucune demande n'est envoyée au prêteur
```

## 4. Parcours et pages

Tracer le parcours principal de l'entrée au résultat, puis les sorties : abandon, erreur, reprise, retour. Pour chaque page, remplir `assets/gabarits/page.md` : objectif, action principale, entrées et sorties, contenu, états, droits. Ne pas y figer la direction artistique : elle se décide après exploration (`ux-art-direction`).

```text
Notification de demande → détail du prêt → accepter → confirmation
                                         ↘ refuser → motif facultatif → liste
Réseau coupé pendant « accepter » : choix gardé, envoi repris, aucun double prêt
```

## 5. Contrôle

La seule liste de contrôle est la porte 1 (`01-cadrage-cahier-des-charges.md` de `start-here`, points B, C, H et I). Si `start-here` n'est pas installé, vérifier la ligne « Prêt quand » de chaque gabarit et le dire.

## 6. Sources

Alan Cooper et NN/g (profils), Mike Cohn (format de story), Bill Wake (INVEST), Dan North (BDD), Cucumber, [*Example Mapping*](https://cucumber.io/blog/bdd/example-mapping-introduction/). Articles d'origine de Wake et North non relus : attribution vérifiée par des sources secondaires le 21 décembre 2026.
