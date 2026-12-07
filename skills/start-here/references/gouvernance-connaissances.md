# Gouvernance des connaissances et traçabilité scientifique

À charger quand on ajoute une nouvelle discipline, une source scientifique ou une règle dans la suite (issue #97). Objectif : éviter l'accumulation de citations décoratives ou de règles périmées sans créer d'usine à gaz.

## 1. Fiche canonique d'une source et d'une règle

Toute règle ajoutée au registre (`00B-registre-central-regles.md`) ou à une fiche `references/` porte :

- **ID stable** et unique (vérifié par `scripts/check_skills.py`), jamais réattribué s'il est retiré.
- **Intention, déclencheur et portée** : quand la règle s'applique, et ses exceptions explicites.
- **Source précise** : auteur/organisme, année/version, URL officielle ou DOI vérifié, date de consultation, et **type d'accès** réel (`texte intégral`, `abstract`, `notice`, `repéré`).
- **Séparation preuve / règle** : distinguer strictement :
  - `[N1]` obligation légale ou norme officielle applicable ;
  - `[N2]` résultat scientifique publié (limité à son protocole et sa population) ;
  - `[N3]` recommandation empirique reconnue ;
  - `[N4]` convention d'ingénierie ;
  - `[N5]` **décision interne de la suite** (ex. les 8 principes Apple obligatoires en interne ne sont pas un [N2]) ;
  - `[N6]` hypothèse ou transposition LLM non encore testée.
- **Critère de recette** : comment vérifier concrètement la règle (script gratuit, lecture de code ou test humain).

## 2. Protocole de revue proportionné

1. **Ne jamais inventer** de DOI, d'auteur, de taux ni de résultat d'étude humaine. Si une source est payante ou inaccessible, écrire `à vérifier (accès restreint)` et ne jamais citer le texte complet protégé.
2. **Signaler les contradictions** entre normes, guides d'entreprises et études empiriques, et écrire l'arbitrage retenu.
3. **Lots atomiques et retrait** : intégrer par petites vagues testées avant/après sur `evals/` ; marquer `obsolète` ou retirer toute règle contredite ou inutile.
4. **Contrôle gratuit en CI** : `scripts/check_skills.py` vérifie l'unicité des identifiants du registre `00B` et la cohérence des liens.
