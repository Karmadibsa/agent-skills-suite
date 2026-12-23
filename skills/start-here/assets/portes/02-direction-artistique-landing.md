# Porte 2 : direction artistique et pages d'accueil

Vérifie que le style vient du public, du contenu et du métier, et que la page ne pourrait pas être celle d'un autre. Skill : `ux-art-direction` ; ouverture de page : `ux-ui-design`, fiche 25.

Charte déjà validée et petite retouche : pas de porte.

Statuts, preuves et dérogations : fiche `portes-par-etape` de `start-here`. Sans objet : seulement avec une preuve.

Niveau module : DA1, DA4, DA5, DA11, DA12, DA15, DA20, DA21, DA22, DA25, DA26, DA30

## A. Point de départ

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| DA1 | [Relecture] | Oui | Public, situation, appareil, tâche principale et contenus réels sont écrits avant tout choix visuel. | Fichier et section |
| DA2 | [Relecture] | Oui | Chaque type de page a son mode : persuader, opérer, lire ou exposer. | Liste page → mode |
| DA3 | [Relecture] | Oui | Refonte : ce qu'on garde, améliore, remplace et retire est décidé. Le logo et le nom ne changent que sur demande. | Tableau |
| DA4 | [Relecture] | Oui | Les mots d'identité du propriétaire sont gardés tels quels, ou la modification est montrée avant et après. | Comparaison des textes |
| DA5 | [Relecture] | Oui | Le brief tient en cinq lignes, et aucune ne conviendrait à n'importe quel concurrent. | Brief, avec la raison de chaque choix |

## B. Choisir une direction

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| DA6 | [Relecture] | Oui | Nouvelle identité : trois planches de composition différentes, pas trois couleurs du même plan. | Fichier des planches, captures 1440 et 375 px |
| DA7 | [Relecture] | Oui | Chaque planche montre un vrai titre, un vrai bouton et un objet réel du métier. | Captures |
| DA8 | [Relecture] | Oui | Les références servent à tirer des principes. Aucun texte, logo ou visuel copié. | Principe retenu par référence |
| DA9 | [Responsable] | Oui | Une direction est choisie ou combinée par une personne. | Choix daté et sa raison |
| DA10 | [Relecture] | Oui | Un thème sombre est voulu, refusé ou reporté, explicitement. | Décision écrite |

## C. Charte

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| DA11 | [Relecture] | Oui | Couleurs, polices, tailles, formes, ombres et mouvement passent par des variables nommées selon leur rôle. | Fichier de variables |
| DA12 | [Auto] | Oui | Contrastes : 4,5:1 pour le texte, 3:1 pour le grand texte, les contours utiles et le focus. | Mesures par couple de couleurs |
| DA13 | [Relecture] | Oui | Deux familles de polices au plus, avec une raison ; licences compatibles. | Noms, fichiers, licences |
| DA14 | [Relecture] | Oui | Images et icônes : origine et droit d'usage connus, un seul jeu d'icônes, pas d'emoji en guise d'icône. | Tableau des visuels |
| DA15 | [Relecture] | Oui | Chaque mouvement a une raison, une durée et une version réduite. « Immédiat » est un choix valable. | Inventaire des transitions |
| DA16 | [Relecture] | Oui | Les états vide, erreur, chargement, focus et désactivé suivent la même charte. | Captures des états |
| DA17 | [Relecture] | Oui | Le ton est écrit, avec des mots à éviter et un exemple réel. | Section de la charte |
| DA18 | [Responsable] | Oui | La charte est validée, avec ses exceptions. | Validation datée |

## D. Page d'accueil ou d'atterrissage

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| DA19 | [Relecture] | Oui | La promesse est comprise sans défiler : quoi, pour qui, que faire. | Captures, ou réponse d'une personne extérieure |
| DA20 | [Relecture] | Oui | Premier écran : une idée, une preuve, une action principale. | Test du retrait à 1440 et 375 px |
| DA21 | [Relecture] | Oui | L'ouverture montre un vrai objet, une vraie donnée ou une vraie démonstration, jamais un faux écran. | Origine de l'objet montré |
| DA22 | [Relecture] | Oui | Avis, chiffres, logos et labels ont une source. Sinon ils sont retirés. | Tableau preuve → source |
| DA23 | [Relecture] | Oui | Chaque section répond à une question ou une objection différente. | Liste section → question |
| DA24 | [Relecture] | (conseillé) | L'action principale est retrouvée au moment où la personne est prête, sans être répétée partout. | Capture de la page entière |

## E. Rendu final

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| DA25 | [Auto] | Oui | `slop_check.mjs` à 1280, 1440, 1920 px et sur mobile : aucun signal fort sans raison écrite. | Rapport JSON |
| DA26 | [Relecture] | Oui | Contrôles à l'œil de la fiche 15 : page interchangeable, cartes imbriquées, sections identiques, accroches creuses. | Une ligne par constat |
| DA27 | [Relecture] | Oui | Logo et nom masqués, la page reste propre à ce projet. | Capture masquée et avis |
| DA28 | [Relecture] | Oui | Réduites à 25 %, les zones se repèrent et la composition ne ressemble pas au plan par défaut. | Capture réduite |
| DA29 | [Auto] | Oui | Les polices, couleurs et espacements affichés sont bien ceux de la charte. | Styles calculés, polices chargées |
| DA30 | [Relecture] | Oui | Aucun débordement ni mot coupé à 320 et 375 px, textes longs compris. | Captures |
| DA31 | [Responsable] | Oui | La page est regardée en entier sur un ordinateur et un téléphone. | Accord daté ou liste de retours |

## Limites

Un détecteur à zéro ne prouve pas qu'une page est belle. Un avis d'IA sur l'originalité est une lecture critique, pas un test auprès du public. Sans test humain, écrire « Non fait ».
