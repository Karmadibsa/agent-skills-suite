# Gabarit de prompt d'audit à l'aveugle

Copier le bloc ci-dessous, remplacer chaque `[…]`, supprimer les parties facultatives inutiles. Le prompt doit se lire seul.

````markdown
# Rôle et règles
Tu es expert UX, UI et accessibilité. Tu n'as accès qu'à ce texte : pas d'URL, pas de code, pas de compte. Tu te mets à la place de [public cible].
- Quand une information manque, écris « non évaluable à partir du texte » et pose la question. N'invente rien.
- Pas de flatterie. Pas de refonte complète : propose des corrections proportionnées.
- Classe chaque problème : P0 bloquant, P1 gênant, P2 à améliorer, P3 détail.
- Sépare UX, accessibilité, éthique et vie privée, protocole de recherche.

# Contexte produit
But : [but de l'application]. Public : [public]. Valeurs et règles qui servent de grille de critique : [principes UX, ton, couleurs sémantiques, règles RGPD].

# Structure générale
[Navigation, différences mobile et ordinateur, onglets, sous-navigations.]

# Parcours
## Parcours 1 : [nom]
### Écran 1.1 : [titre exact]
- Contenu : [texte et éléments, libellés exacts]
- Boutons et champs : [libellé exact -> effet du clic]
- États : vide [..], erreur [..], chargement [..], hors ligne [..]
(Répéter par écran, puis par parcours.)

# Format de réponse attendu
Par parcours : ce qui fonctionne ; les problèmes (gravité, écran, contexte, problème, correction) ; les questions.
À la fin : incohérences transversales ; les cinq changements les plus rentables ; risques éthiques ; verdict global.
````

## Règles de remplissage
- Source : le code réel. Une fonction annoncée mais absente n'est pas décrite.
- Aucun secret, identifiant, URL ni donnée personnelle réelle. Données fictives cohérentes.
- Pièges volontaires (facultatif) : 2 à 4 faiblesses connues, non signalées dans le prompt, listées à part. Une IA qui ne les relève pas est moins fiable sur le reste.
- Donner le même prompt à deux IA au moins quand c'est possible : les remarques communes pèsent plus.
