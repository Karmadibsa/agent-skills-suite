# Ajouter un contenu au site

Le site n'a pas d'étape de construction : ce sont des fichiers HTML, CSS et JS servis tels quels.
Les listes, les filtres et les nombres affichés sont écrits dans les pages par `scripts/build_site.py`.
Ne les modifiez jamais à la main : ils seraient réécrits.

## Un composant

1. Créer `website/composants/<slug>/` avec `demo.html`, un fichier CSS et, si besoin, un fichier JS.
   Copier l'en-tête d'une démo voisine : elle charge `../tokens.css` et `../demo.css`. Un seul élément porte `data-snippet`.
2. Ajouter son entrée dans `website/composants/catalog.js`. Le plus sûr : copier une entrée proche.
   - `family` : une des familles listées en haut de `scripts/build_site.py`.
   - `question` : la phrase affichée sur la carte.
   - `parts` : le nom de chaque partie, en français (`fr`) et en anglais (`en`). Il part dans la demande à copier.
     `sel` dit où elle se trouve dans la démo : toucher le nom l'éclaire.
   - `vise` : la partie à éclairer dès l'ouverture, quand le composant n'occupe qu'un morceau de l'écran (une barre, un bouton). `montre` : la commande à toucher d'abord si cette partie est cachée au départ.
   - `ecran: "telephone"` : la démo s'affiche dans un téléphone, 390 × 844. Décor commun : `ecran.css`.
   - **Rien de faux** : chaque lien, bouton ou onglet visible fait quelque chose. Pour la suite d'un lien, écrire son contenu dans le bloc `#suite` de la démo et charger `suite.js`. Sinon, retirer la commande.
   - `controls` : deux à cinq réglages propres à ce composant (`range`, `segmented`, `toggle`, `accent`, `texte`).
3. Mesurer la carte et réécrire la page, puis vérifier que chaque réglage change vraiment quelque chose :

```bash
python scripts/build_site.py --mesurer <slug>
node scripts/test_reglages.mjs <slug>
node scripts/test_vivant.mjs <slug>   # touche chaque commande et signale celles qui ne font rien
python scripts/check_components.py
```

## Un squelette (hero, navigation, pied de page…)

Même chose, avec un dossier `website/composants/squelettes/<nom>/`, une entrée dans `squelettes.js`
et un slug écrit `squelettes/<nom>`. Les dessins partagés sont dans `squelettes/images/`.

## Une fiche de connaissance

1. Ajouter un objet dans `website/connaissances/fiches.js`, à l'endroit voulu de son `chapitre`. Champs à ne pas oublier :
   - `domaine` : le sujet, parmi `SUJETS` dans `scripts/build_site.py` ;
   - `pour` : une ou plusieurs situations, parmi `SITUATIONS` dans le même fichier ;
   - `sources` : adresse lue et vérifiée, avec son niveau de preuve ;
   - `controle` : la règle, comment la vérifier, ce qu'il faut éviter.
2. Réécrire la page :

```bash
python scripts/build_site.py --fix
```

Les deux demandes à copier (« M'expliquer cette notion » et « L'appliquer à mon projet ») se composent seules à partir de la fiche.
Un sujet ou une situation inconnus arrêtent le script, avec la liste des choix possibles.

## Une famille, un sujet ou une situation

Ajouter une ligne dans la liste correspondante en haut de `scripts/build_site.py`, puis relancer avec `--fix`.
Pour une situation, indiquer trois fiches par lesquelles commencer.

## Un style

Ajouter une entrée dans `website/composants/styles.js` et ses variables dans `habillages.css`.
Regarder ensuite le résultat sur plusieurs familles, en clair et en sombre.

## Avant de proposer

```bash
python scripts/run_local_checks.py --full --jobs 4
```

Regarder aussi la page à 1440 et à 375 px : un contrôle à zéro ne dit pas si c'est beau.
