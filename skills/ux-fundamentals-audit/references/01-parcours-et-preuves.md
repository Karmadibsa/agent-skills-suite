# 01 — Grille des fondamentaux par parcours

## Ce qui compte comme preuve

Relever version, environnement, rôle autorisé, données fictives, taille, périphérique, thème et préférence de mouvement. Pour chaque changement d’état, noter **avant → geste → pendant → après → retour**. Le clavier, le petit écran et la réduction des mouvements peuvent produire des comportements différents. Les combiner sur les parcours critiques. Tester au moins une navigation rapide et une annulation. Ne pas déduire une observation dynamique d’une feuille CSS.

| ID | Vérification | Épreuve qui révèle un défaut |
| --- | --- | --- |
| F01 | **Droits et confidentialité**. Identifier l’action, les données exposées, qui peut voir et agir. Pour une opération protégée, retrouver dans la documentation, le code et les tests autorisés où le serveur fait respecter les droits. Examiner stockage local, historique, messages et télémétrie sans recopier de contenu sensible. | Une action masquée ne prouve aucun contrôle côté serveur. Si seuls les écrans sont accessibles, noter la partie serveur inconnue. Utiliser les cas de refus prévus dans les tests existants. |
| F02 | **Sécurité de l’action**. Le destinataire, la portée, le coût et les conséquences sont visibles avant engagement. Vérifier annulation, prévention du double envoi, restauration ou confirmation adaptée. | Sur un substitut local sans effet externe, simuler double activation, abandon et réponse tardive. Aucune opération réelle. Une notification d’annulation doit restaurer l’état, y compris les données. |
| F03 | **Accès au clavier et focus**. Depuis le début du parcours, utiliser Tab, Maj+Tab, activation et touches du composant. Suivre le focus à l’ouverture, après erreur, à la fermeture et en revenant en arrière. | Un tiroir fermé ne garde aucune cible active. Une modale contient le focus et permet de ressortir. Sur changement de page, la destination est annoncée ou identifiable. Si le déclencheur disparaît, prévoir un successeur logique. |
| F04 | **Sens accessible**. Examiner titres, régions, noms, rôles, états, relations et annonces dans l’arbre d’accessibilité. Vérifier que les messages utiles sont perceptibles sans voler le focus. | Couper son et couleur. Le changement reste explicite. Une icône seule a un nom utile. Distinguer une inspection de l’arbre d’un essai vocal avec lecteur d’écran. |
| F05 | **Perception et manipulation**. Vérifier contraste sur les fonds réellement rendus, focus non masqué, agrandissement du texte, repli à 320 px CSS, texte long, toucher sans survol et alternative au glissement. | Essayer le clavier virtuel, une barre fixe et une erreur longue. Pour le texte ordinaire, viser au moins 4,5 pour 1, pour le grand texte et les indices graphiques essentiels 3 pour 1 selon les critères applicables. Distinguer la cible interne de 44 px du minimum AA de 24 px CSS avec exceptions. |
| F06 | **Divulgation progressive**. L’action fréquente et ses prérequis sont immédiatement repérables. Les réglages rares se découvrent par un intitulé précis. Vérifier l’état ouvert ou fermé, le retour et la conservation des valeurs. | Chercher une erreur dans une section repliée. La rendre repérable et joignable. Les conséquences d’une validation restent visibles sans déplier une aide. Un écran simple sans option secondaire peut déjà satisfaire ce besoin. |
| F07 | **Sortie, continuité et entrée**. Nommer le repère conservé, ce qui quitte la scène, le nouvel objet qui se construit et le lien avec le geste. Observer l’aller et le retour au ralenti si besoin, puis à vitesse normale. | Liste → détail, le résumé choisi rejoint l’en-tête et le contenu apparaît autour. Retour, le détail se replie vers le même élément. Signaler une coupe sèche injustifiée, un écran blanc, un mouvement inversé ou un fondu global sans repère. Une transition voulue et absente est un écart de conception. |
| F08 | **Interruption et mouvement réduit**. Pendant la construction et la déconstruction, interrompre par retour, fermeture ou nouvelle sélection. Rejouer avec réduction de mouvement et sans API de transition si possible. | La dernière intention gagne. Aucun écran fantôme, verrou, défilement bloqué ou double focus. En mode réduit, retirer les déplacements non essentiels et transmettre le nouvel état par titre, sélection, focus ou texte. |
| F09 | **Attente, vide, erreur et reprise**. Parcourir chargement, résultat vide, échec puis nouvelle tentative. Préserver la saisie non sensible, les choix et la capacité d’annuler. | Avec une réponse lente simulée et deux sélections successives, la première ne remplace jamais la seconde. Au retour du réseau, éviter tout envoi en double. |
| F10 | **Orientation et retour**. Vérifier destination, titre, sélection, historique, lien direct, retour navigateur et fermeture locale. Comparer position, filtre et saisie avant et après. | Ouvrir depuis une liste filtrée puis depuis un lien direct. Revenir au même objet dans le premier cas et à une destination utile dans le second. Une URL fermée ne doit pas rouvrir le panneau au rechargement. |

## Décider du mouvement

La continuité est une exigence de conception de la suite [N5]. Dans le mode normal, attendre une transition perceptible pour un vrai changement de contexte, sauf justification liée à la tâche. Pour une modification répétitive ou urgente, une mise à jour immédiate avec repère stable peut être préférable. Une animation d’entrée sur chaque ligne ne remplace pas la sortie de l’écran précédent. Les actions doivent rester disponibles pendant le mouvement.

- **Même objet, nouvelle profondeur**. Conserver miniature ou titre, révéler le détail autour, inverser au retour. Ne jamais montrer deux versions interactives de l’objet.
- **Nouvelle étape**. Conserver le repère d’étape et les informations validées. Faire sortir l’étape actuelle, puis entrer la prochaine dans le sens du parcours. Tester le sens inverse et la lecture droite à gauche si prévue.
- **Vues sœurs**. Laisser la navigation stable, déplacer la sélection et renouveler le contenu concerné. Sur un changement de filtre, garder les axes et la ligne de lecture.
- **Interruption**. Déclencher le retour dès le premier signe visible de changement. Une attente fixe seule ne démontre pas qu’on a réellement interrompu l’animation.

## Instrumenter si Playwright est disponible

Importer le module depuis son emplacement installé dans un test local autorisé. Passer des sélecteurs stables qui existent avant ou après, et une action réversible. L’observation s’arrête après la fenêtre demandée. Utiliser ensuite une assertion spécifique à la destination et observer visuellement le rendu.

```js
import { observeTransition } from './scripts/observe-transition.mjs';
const trace = await observeTransition(page, ['#liste', '#detail'], () =>
  page.getByRole('button', { name: 'Ouvrir la fiche' }).click()
);
console.log(trace);
```

Le module observe le document courant par échantillonnage. Les transitions très brèves, canvas, iframes et changements complets de document demandent une vidéo locale autorisée ou une autre observation. Les animations comptées incluent les effets ambiants. Vérifier leur cible et la chronologie. Un compteur positif ne prouve pas une transition utile. Une trace interrompue, vide ou sans rendu exploitable laisse la preuve ouverte.

### Mesurer les états interactifs

Sur des libellés simples, utiliser `scripts/inspect-contrast.mjs` après stabilisation des styles. Faire un relevé avant et après chaque sélection, au clavier, pour chaque thème. Sur un groupe d’onglets, faire passer chaque onglet par l’état actif. Contrôler que la liste de résultats contient les cibles attendues.

```js
import { inspectContrast } from './scripts/inspect-contrast.mjs';
const tabs = page.getByRole('tab');
await tabs.first().focus();
await page.keyboard.press('ArrowRight');
const mesures = await tabs.evaluateAll(inspectContrast);
```

Le relevé donne l’index de la cible, le contraste texte/fond et, si le focus est visible, le contraste du contour extérieur sur le fond parent et le test de pointage au centre. Les ratios portent sur des couleurs CSS sRGB opaques. Un résultat nul, une cible absente ou non rendue reste à examiner. Les dégradés, transparences composées, cadres internes, pseudo-éléments, superpositions, textes multicolores et autres formes de focus exigent une inspection du rendu. Un point central accessible ne garantit pas que tout le contrôle est lisible. Vérifier aussi la tabulation réelle et les annonces vocales.

## Matrice et verdict

Pour chaque paire parcours × contrôle, consigner le contexte, un résultat **satisfait / écart / inconnu / sans objet motivé**, un mode de preuve **Exécuté / Simulé / Lu dans le code / Non fait** et une observation vérifiable. Un contrôle partiellement vérifié doit montrer sa partie inconnue. Un contrôle dynamique seulement lu reste inconnu sauf défaut établi. Ne compter comme couverts que les résultats démontrés, écarts compris. Exclure les seuls sans objet motivés. Donner les nombres vérifiés et applicables, lister les inconnus. Sans inventaire fiable, la couverture reste partielle.

Exemple fictif, recherche → fiche → retour. F03, écart exécuté, après Échap le focus tombe sur le corps de page. F07, inconnu, seule la règle CSS a été lue. F01, droits serveur non vérifiés, accès au seul prototype. Même si la fiche est jolie, le bilan reste partiel.

P0 pour perte irréversible, exposition critique démontrée ou parcours essentiel inaccessible. P1 pour une fonction majeure bloquée ou un défaut sérieux d’accès. P2 pour une friction reproductible avec contournement. P3 pour une amélioration facultative. Justifier l’impact, sans transformer une préférence visuelle en obligation réglementaire. Ne délivrer aucune certification globale à partir de cette grille.

## Contrôle local de la matrice

Lancer `python scripts/check_coverage.py matrice.json` depuis le dossier du skill ou remplacer le chemin JSON par `-` pour lire l’entrée standard UTF-8. Utiliser un nom distinct par trajet et par contexte significatif. Extrait volontairement incomplet, le vérificateur doit signaler les lignes manquantes.

```json
{
  "Recherche filtrée vers fiche, clavier": {
    "aller": {
      "F01": ["sans objet", "code", "Catalogue public fictif, aucune donnée privée sur ce trajet"],
      "F03": ["satisfait", "exécuté", "Essai 1, Entrée ouvre la fiche et place le focus sur le titre"],
      "F07": ["inconnu", "code", "Transition déclarée mais non observée"]
    },
    "retour": {
      "F03": ["écart", "exécuté", "Essai 2, Échap envoie le focus sur le corps de page"],
      "F08": ["inconnu", "non fait", "Interruption non rejouée"]
    }
  }
}
```

- Chaque ligne contient le résultat, le mode (`exécuté`, `simulé`, `code`, `non fait`) et la preuve ou la raison. Renseigner F01 à F10 pour chaque sens. Les sous-tests non réalisés restent visibles dans les limites. Scinder les contextes si leurs résultats diffèrent.
- Pour une destination réellement terminale, remplacer `retour` par `sans_retour` avec une justification. Le clavier, la continuité et l’orientation (F03, F07, F10) restent à examiner sur chaque changement d’écran. Une coupe instantanée peut être justifiée par la tâche ou le mode réduit.
- Le code de sortie 2 indique un format invalide, 1 une lacune ou un écart, 0 une couverture déclarée complète sans écart. Un écart démontré compte comme vérifié. Le script ne juge ni la véracité des observations, ni l’exhaustivité de l’inventaire, ni la gravité. Les simulations restent identifiées dans le rapport.

### Détecter un trajet entièrement omis

Figer avant l’essai une liste JSON indépendante, par exemple `["Catalogue → fiche, clavier", "Lien direct → fiche, mobile"]`. Nommer les trajets sans identifiant personnel. Une matrice construite uniquement à partir des réussites ne peut pas révéler une route oubliée.

Depuis le dossier du skill, les commandes écrivent sur la sortie standard. Utiliser des fichiers existants ou remplacer un seul chemin par `-` pour lire du JSON UTF-8 sur l’entrée standard.

```sh
python scripts/check_coverage.py --inventory trajets.json --init
python scripts/check_coverage.py --inventory trajets.json observations.json --json
python scripts/check_coverage.py --inventory trajets.json observations.json --strict
```

Le premier appel prépare les deux sens et vingt lignes inconnues par trajet. Le deuxième compte aussi les trajets entièrement absents, sans écarter les découvertes de l’essai. Une exclusion en mode « non fait » reste une lacune. Le troisième réserve « satisfait » aux essais exécutés, même pour les droits et les pannes. Une panne simulée documentée reste visible mais ne remplace jamais une observation réelle en mode strict. Ne pas provoquer d’incident réel pour faire monter le compteur.

En lecture seule, importer les fonctions depuis le dossier `scripts` et garder les deux structures en mémoire. Conserver les noms d’origine pour la comparaison.

```python
from check_coverage import evaluate, template

trajets = ["Catalogue → fiche, clavier", "Lien direct → fiche, mobile"]
observations = template(trajets)
# Remplir au fil des observations. Un contrôle non essayé reste inconnu.
verifies, applicables, lacunes, ecarts = evaluate(observations, trajets, strict=True)
```

## Repères

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) pour contraste, reflow, accès clavier, focus, cibles, erreurs et annonces. [Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) relève du niveau AAA. La réduction des mouvements est aussi une exigence interne.
- [WAI-ARIA APG, Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) pour le comportement d’un contrôle dépliant.
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) pour cadrer les preuves de sécurité applicative. La grille se limite aux parcours et aux vérifications défensives autorisées.
