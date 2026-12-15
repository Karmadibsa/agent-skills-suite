# Modèle de profil projet (`.agents/profile.md`)

Le profil est un fichier court que tous les skills de la suite lisent au démarrage. Il évite de reposer les mêmes questions à chaque session et permet d'adapter les règles par défaut à un projet précis.

Règles :

- Rester sous 60 lignes. Pas de prose : des valeurs.
- Une valeur inconnue s'écrit `à confirmer`, jamais une supposition présentée comme un fait.
- Le profil est versionné avec le projet. Il ne contient aucun secret.

## Modèle à copier

```markdown
# Profil projet

<!-- Lu par les skills de la suite Agent Skills. Mis à jour : AAAA-MM-JJ. -->

## Identité
- Nom : <nom>
- But en une phrase : <ce que le produit permet de faire, pour qui>
- Stade : idée | cadrage | spécifié | développement | production | reprise
- Type : application web | SaaS | mobile | desktop | CLI | API | bibliothèque | site vitrine | autre
- Public : grand public | métier | interne | développeurs
- Langue des livrables : fr | en

## Technique
- Stack : <langages, frameworks, base de données>
- Hébergement : <local | Netlify | Vercel | serveur | à confirmer>
- Commandes : dev `<cmd>` · test `<cmd>` · build `<cmd>`

## Réglages de la suite
- Rigueur : légère | standard | stricte
- Niveau de détail : très court | court | standard | détaillé
- Domaine(s) et support(s) : <ex. web, desktop, santé, finance, sport | généraliste>
- Budget d'infrastructure : 0 €/mois | limité (<montant>) | non contraint
- Données sensibles : aucune | personnelles | santé | finance | mineurs
- Module « Bug ou idée ? » : désactivé | prototypes | toujours | jamais
- Cible d'affichage : mobile d'abord | desktop d'abord | les deux
- Niveau d'accessibilité visé : WCAG 2.2 AA | AAA sur les parcours critiques | à confirmer
- Mode de retours : avis d'abord | appliquer puis montrer

## Conventions d'interface (préférences du propriétaire, facultatif)
- Actions en icône seule : convention de la suite | étendue à <liste>
- Composants : natifs | maison aux couleurs de la marque
- Accent réservé à : <ex. une seule action principale par écran>
- Thème sombre : non | prévu dès le départ | prévu après la refonte
- Transition de vue : automatique | à valider | immédiat
- Entrée en cascade : automatique | à valider | immédiat
- Portée validée : <vues concernées, repère à conserver, exceptions>

## Conventions du projet
- Emplacements des livrables : défauts de la suite | <écarts éventuels>
- Branche principale : <main>
- Style de commit : Conventional Commits | <autre>

## Décisions déjà prises
- <décision courte> — voir docs/adr/ADR-NNN si disponible

## Points ouverts
- <question en attente de réponse>
```

## Choisir le niveau de rigueur

Le niveau suit le risque du projet, pas l'envie de bien faire : chaque vérification coûte du temps et des questions. Proposer le niveau à l'utilisateur à partir de ces critères, puis le laisser trancher.

| Niveau | Quand le proposer | Ce que ça change |
| --- | --- | --- |
| `stricte` | Utilisateurs réels en production, données de santé, de paiement ou de mineurs, obligations légales fortes, équipe nombreuse | Checklists complètes, chaque règle sourcée, tests et preuves exigés, revue sécurité et conformité |
| `standard` | Projet suivi destiné à être utilisé, sans données sensibles, petite équipe | Workflow complet, preuves sur les points critiques |
| `légère` | Prototype jetable, démo, outil personnel, exploration | Seulement les points bloquants, aucune documentation en plus |

Règle de départage : au moindre critère « stricte », proposer `stricte` ; en cas de doute entre `légère` et `standard`, proposer `standard`.

## Valeurs par défaut

Quand une valeur n'est pas connue et que l'utilisateur ne répond pas :

| Champ | Défaut | Pourquoi |
| --- | --- | --- |
| Rigueur | proposée selon le tableau ci-dessus, `standard` si rien n'est connu | Équilibre entre vitesse et preuves |
| Budget | `0 €/mois` | Défaut historique de la suite, modifiable |
| Données sensibles | `à confirmer` | Ne jamais supposer qu'il n'y en a pas |
| Module « Bug ou idée ? » | `désactivé` si données sensibles ou `à confirmer` ; `prototypes` seulement sans données sensibles | `PRIV-FEEDBACK` : zéro télémétrie permanente ; mode minimal et opt-in seulement après revue |
| Accessibilité | `WCAG 2.2 AA` | Niveau de référence légal le plus courant [N1] |
| Langue | langue de l'utilisateur | |

## Effet des réglages sur les skills

| Réglage | Effet |
| --- | --- |
| Rigueur `légère` | Checklists réduites aux points bloquants ; pas d'ADR ni de spécification formelle sauf demande |
| Rigueur `stricte` | Checklists complètes, preuves exigées, revue sécurité systématique |
| Niveau de détail `très court` | Sortie condensée (résultat / preuve / blocage / prochaine action), sans jamais supprimer un fait critique ni un statut `Non fait` |
| Domaine(s) et support(s) | Charge en plus les fiches sectorielles et ergonomiques applicables sans alourdir le reste |
| Données `santé`, `finance`, `mineurs` ou `à confirmer` | Module et captures/diagnostics étendus désactivés par défaut ; chiffrement et journalisation renforcés |
| Budget non contraint | Les skills peuvent proposer des services payants, en indiquant le coût |
| Stade `reprise` | Les skills reconstituent les règles depuis le code au lieu d'exiger une spécification |
| Mode de retours `appliquer puis montrer` | Sur lots dictés à la voix, appliquer directement, résumer chaque point en 1 ligne et nommer l'ambiguïté tranchée (ne bloquer que sur lectures opposées, identité, suppression ou données) |
