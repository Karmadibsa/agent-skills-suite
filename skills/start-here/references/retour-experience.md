# Retour d'expérience sur les skills

Objectif : faire progresser la suite à partir de l'usage réel. Chaque fois qu'un skill a laissé l'IA se tromper, oublier quelque chose ou obliger l'utilisateur à répéter une consigne, ce manque devient une règle proposée pour la suite.

Ne pas confondre avec les règles propres au projet : une préférence de goût ou une convention de ce projet va dans `.agents/profile.md` (section « Conventions d'interface » ou « Décisions déjà prises »), pas dans le retour d'expérience.

## 1. Quand le proposer

- À la fin d'un chantier conséquent (une refonte, un audit et ses corrections, une mise en ligne).
- Quand l'utilisateur a dû corriger, compléter ou répéter quelque chose que le skill aurait dû prévoir.
- Quand l'utilisateur le demande.

Pas après chaque petite tâche : un retour sans contenu fait perdre du temps. S'il n'y a rien à signaler, le dire en une ligne.

## 2. Comment le rédiger

1. **Relire la session** : repérer les corrections explicites (« non, pas comme ça »), les consignes répétées, les retours en arrière, les modifications que l'utilisateur a faites lui-même, et les points où un skill était muet ou contradictoire.
2. **Trier** : ne garder que ce qu'un autre projet rencontrerait aussi. Ce qui est propre à ce projet va dans le profil.
3. **Pour chaque point retenu**, écrire : ce qui s'est passé, la règle proposée, le skill et le fichier où l'ajouter, son niveau de preuve, et un critère de recette vérifiable.
4. **Ne jamais inventer** : chaque point renvoie à un fait de la session. Si la raison n'a pas été dite, la proposer comme hypothèse et la faire confirmer.
5. **Montrer le retour à l'utilisateur** et ne l'enregistrer qu'avec son accord.

Niveau de preuve : un seul projet est un signal terrain à confirmer. Marquer [N6] par défaut, [N3] seulement si le point rejoint une source reconnue (WCAG, NN/g, OWASP, documentation officielle) ou s'est répété sur plusieurs projets.

## 3. Confidentialité

- Aucune donnée personnelle, aucun secret, aucune adresse, aucun nom de client ou de personne.
- Décrire le projet de façon générique (« site associatif, site public et administration, JavaScript sans framework ») si l'utilisateur ne veut pas le nommer.
- Rien n'est envoyé automatiquement. L'utilisateur choisit de le garder, de le partager au mainteneur ou de l'ouvrir en issue sur le dépôt de la suite.

## 4. Modèle

Enregistrer dans `docs/retours-skills/AAAA-MM-JJ-<sujet>.md` :

```markdown
# Retour d'expérience — <sujet> (<date>)

Contexte : <type de projet, générique> · Skills utilisés : <liste> · Durée : <ordre de grandeur>

## Ce qui a manqué

### 1. <titre court>
- Ce qui s'est passé : <fait observé dans la session>
- Règle proposée : <règle formulée pour tout projet>
- Où l'ajouter : <skill>/<fichier>
- Niveau de preuve : [N6] (ou [N3] avec la source)
- Critère de recette : <vérification concrète>

## Ce qui a bien marché
- <règle ou fiche qui a évité une erreur, à garder telle quelle>

## Règles propres au projet (ajoutées au profil, pas à la suite)
- <préférence ou convention>
```

## 5. Partager le retour

Le dépôt de la suite propose un modèle d'issue « Retour d'expérience » : https://github.com/Karmadibsa/agent-skills-suite/issues/new/choose. Coller le contenu du fichier, après relecture de la section Confidentialité.

| Critère de recette | Méthode |
| --- | --- |
| Chaque point renvoie à un fait de la session | Relecture |
| Aucun élément propre au projet dans les règles proposées | Relecture |
| Aucune donnée personnelle ni secret | Relecture |
| Le retour a été montré et validé avant enregistrement | Confirmation de l'utilisateur |
