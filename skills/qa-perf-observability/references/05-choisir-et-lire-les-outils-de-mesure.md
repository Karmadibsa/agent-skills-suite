# 05 — Choisir et lire les outils de mesure

À charger pour mesurer une page, comparer deux versions ou répondre à « mon site est-il rapide, sobre, accessible ? ». Les seuils sont dans la fiche 02. Aucun outil n'est obligatoire : prendre celui qui répond à la question.

## 1. Partir de la question

| Question | Outil | Ce qu'il ne dit pas |
| --- | --- | --- |
| Qu'est-ce qui ralentit cette page ? | Lighthouse, onglet Performance | L'expérience réelle des visiteurs |
| Les vrais visiteurs attendent-ils ? | CrUX, par PageSpeed Insights ; Search Console | Rien si la page a trop peu de visites Chrome |
| Que se passe-t-il ailleurs, sur un autre réseau ? | WebPageTest | L'usage réel |
| Ai-je dégradé quelque chose ? | Lighthouse répété, budgets en test | L'ergonomie |
| Y a-t-il des erreurs d'accessibilité détectables ? | axe, WAVE, Lighthouse | La conformité : clavier et lecteur d'écran restent à faire |
| Le HTML est-il valide ? | Validateur du W3C | La qualité du contenu |
| La page est-elle lourde ? | Poids, requêtes, éléments, mesurés dans le navigateur | L'impact environnemental exact |

Avant d'ajouter un outil : licence, prix, limites d'usage, donnée envoyée, et ce qu'il apporte de plus que ceux déjà là. Si un service reçoit l'adresse, demander l'accord pour une page privée. GTmetrix et outils similaires recoupent souvent Lighthouse : n'en garder qu'un.

## 2. Terrain et laboratoire

- **Terrain** : vrais visiteurs, 75e centile, période glissante de 28 jours. Une correction du jour ne s'y voit pas encore. Sans donnée pour la page, PageSpeed montre celle du site entier : le signaler.
- **Laboratoire** : une machine, un réseau simulé. Utile pour chercher une cause.
- **INP** demande de vraies interactions. En laboratoire, le TBT n'en est qu'un indice : ne jamais écrire « INP mesuré » à partir de lui.
- Pas de donnée de terrain : écrire « laboratoire seulement ».

## 3. Mesurer pour comparer

1. Même page, même version d'outil, même machine, même profil mobile ou ordinateur, extensions coupées, build servi comme en production.
2. **Cinq passages, médiane** : selon Lighthouse, la médiane de 5 est deux fois plus stable qu'un seul passage. Trois passages suffisent pour un repérage.
3. Noter la médiane **et** l'étendue. Un écart plus petit que l'étendue n'est pas un progrès démontré.
4. Garder les JSON bruts, la date et le commit.
5. Changer une chose à la fois.

```text
npx lighthouse <adresse> --output=json --output-path=mesure-1.json --form-factor=mobile
```

Cette commande télécharge Lighthouse : accord nécessaire s'il n'est pas déjà dans le projet. Outil absent : « Non fait », jamais une note estimée à la lecture du code.

## 4. Écoconception

Mesurer d'abord des faits : poids transféré, requêtes, éléments du DOM, médias inutilisés, cache, travail en arrière-plan. Puis se demander si la fonction est utile : la page la plus sobre est parfois celle qu'on retire.

| Outil | Ce qu'il donne | Précaution |
| --- | --- | --- |
| EcoIndex | Note A à G selon DOM, requêtes et poids | Comparer des pages de même type. Algorithme et résultats en CC BY-NC-ND : citer la source, vérifier avant un usage commercial ; ne pas recopier la formule |
| Website Carbon | Estimation à partir du poids, modèle SWDM v4 | Estimation, pas une mesure |
| Ecograder | Note combinant plusieurs critères, dont carbone estimé et hébergement | Pondération exacte non vérifiée |
| RGESN 2024 | Référentiel de questions, sans note carbone | Se remplit avec l'équipe, ne s'automatise pas en entier |

Ces notes n'ont ni la même base ni le même périmètre : ne pas les convertir, ne pas les moyenner. Écrire « estimation selon <outil>, <date> » pour toute valeur en CO₂e. Un hébergement « vert » ne compense pas une page inutilement lourde.

## 5. Rendre le résultat

| Page et profil | Mesure | Médiane (étendue) | Source | Cible du projet | Suite |
| --- | --- | --- | --- | --- | --- |
| <page, mobile> | LCP | <valeur (min–max)> | laboratoire, 5 passages | <seuil choisi> | <cause et action> |

- **Pas de note globale** qui mélange vitesse, accessibilité et sobriété : une bonne moyenne cache un point bloquant.
- Un score de 100 ne prouve ni l'accessibilité, ni la sécurité, ni un bon référencement.
- Une cause se démontre : corriger, remesurer, comparer.

## Sources lues le 21 décembre 2026

[Lighthouse, variabilité](https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md), [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about), [CrUX API](https://developer.chrome.com/docs/crux/api) (clé nécessaire), [outils de vitesse](https://web.dev/articles/speed-tools), [EcoIndex](https://www.ecoindex.fr/comment-ca-marche/), [Sustainable Web Design](https://sustainablewebdesign.org/estimating-digital-emissions/), [Website Carbon](https://www.websitecarbon.com/how-does-it-work/), [RGESN 2024](https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/). Page d'Ecograder refusée à la lecture automatique : description issue de sources secondaires. WAVE, WebPageTest et GTmetrix : conditions d'usage non vérifiées.
