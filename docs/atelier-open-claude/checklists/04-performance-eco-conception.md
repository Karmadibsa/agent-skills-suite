# Porte 4 : performance et sobriété

Vérifie les objectifs **choisis pour ce projet** à la porte 1. Skill : `qa-perf-observability`, fiches 02 et 05.

Un site photo et un outil de bureau n'ont pas les mêmes seuils. Sans objectif écrit, le décider d'abord (PF1) au lieu d'appliquer une note au hasard.

Statuts, preuves et dérogations : fiche `portes-par-etape` de `start-here`. Sans objet : seulement avec une preuve.

Niveau module : PF1, PF2, PF3, PF4, PF6, PF7, PF8, PF10, PF11, PF12, PF13, PF16, PF22

## A. Mesurer correctement

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| PF1 | [Responsable] | Oui | Les objectifs du projet sont écrits : pages, appareil, mesures, seuils et raison. | Cahier des charges ou décision |
| PF2 | [Auto] | Oui | La mesure porte sur la version de production servie comme en ligne, cache vide, sans extension. | Commande et en-têtes |
| PF3 | [Auto] | Oui | Même machine, même version, même profil avant et après. | JSON bruts et versions |
| PF4 | [Auto] | Oui | Au moins trois passages, cinq pour comparer ; médiane et étendue notées. | Tous les passages |
| PF5 | [Relecture] | Oui | Les pages mesurées couvrent les types de pages, pas seulement l'accueil. | Tableau page → mesures |
| PF6 | [Relecture] | Oui | Laboratoire et terrain sont distingués. Aucune donnée de terrain inventée. | Mention dans le rapport |

## B. Vitesse ressentie

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| PF7 | [Auto] | Oui | LCP et CLS tiennent les objectifs du projet (repères « bon » : 2,5 s et 0,1). | Mesures |
| PF8 | [Relecture] | Oui | Clics, saisies et filtres répondent vite sur un appareil modeste. INP seulement s'il est réellement mesuré (repère : 200 ms). | Mesure ou trace d'interaction |
| PF9 | [Relecture] | Oui | L'image ou le texte principal n'est pas retardé par un chargement différé ou un script. | Trace et balise |
| PF10 | [Auto] | Oui | Images et contenus injectés ont leur place réservée. | CLS et HTML |
| PF11 | [Relecture] | Oui | Après un délai ou une coupure, l'écran dit ce qui se passe et permet de reprendre. | Essai en réseau lent |

## C. Poids et utilité

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| PF12 | [Auto] | Oui | Poids, requêtes et JavaScript sont mesurés et tiennent le budget du projet. | Relevé réseau |
| PF13 | [Auto] | Oui | Images à la bonne taille, format moderne, chargement différé sous l'écran. | Tableau image → taille |
| PF14 | [Auto] | Oui | Polices : seulement les familles, graisses et caractères utilisés. | Fichiers chargés |
| PF15 | [Relecture] | Oui | Chaque script tiers et chaque dépendance a une raison actuelle. | Liste et raison |
| PF16 | [Relecture] | Oui | Rien ne tourne pour rien : onglet caché, vidéo automatique, interrogation répétée. | Trace ou code |
| PF17 | [Relecture] | (conseillé) | Une longue liste reste fluide : pagination, chargement par parties ou affichage partiel. | Essai avec des données réalistes |
| PF18 | [Auto] | Oui | Le cache est adapté : long pour les fichiers versionnés, revalidation pour les pages. | En-têtes |

## D. Écoconception

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| PF19 | [Relecture] | Oui | Les fonctions peu utiles ont été retirées ou allégées avant d'optimiser. | Liste des choix |
| PF20 | [Auto] | (conseillé) | EcoIndex ou un autre indice est relevé sur des pages de même type, avec date et source. | Résultat |
| PF21 | [Relecture] | (conseillé) | Les critères utiles du RGESN ont un statut et une suite. | Tableau |

## E. Conclusion

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| PF22 | [Relecture] | Oui | Aucun score n'a été gagné en masquant du contenu, en trompant l'outil ou en dégradant l'accessibilité. | Relecture du diff |
| PF23 | [Relecture] | Oui | Le rapport ne mélange pas vitesse, accessibilité et sobriété dans une note unique. Toute valeur de CO₂e est dite estimée. | Rapport |
| PF24 | [Relecture] | (conseillé) | Une alerte ou un budget en test évite la prochaine régression. | Configuration |
| PF25 | [Responsable] | Oui | Chaque objectif manqué est corrigé ou accepté avec une raison. | Décision datée |

## Limites

Seuls LCP, INP et CLS ont ici des repères publics ([web.dev](https://web.dev/articles/vitals)). Les autres seuils sont des choix du projet. Outil absent : « Non fait », jamais une note estimée.
