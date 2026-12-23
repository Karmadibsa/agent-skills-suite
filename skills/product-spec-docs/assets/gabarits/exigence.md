# Exigences : <projet ou module>

<!-- EX-NN : exigence fonctionnelle ou de qualité. RM-NN : règle métier. Un identifiant ne change jamais et n'est jamais réutilisé. -->

### EX-01 : <titre court>

- **Exigence** : <acteur ou système> doit <une seule capacité ou qualité>.
- **Type** : fonction | qualité (performance, accessibilité, sécurité, vie privée…)
- **Pourquoi** : <besoin du brief>
- **Source** : <personne, document, texte officiel, mesure> · Preuve : <observé | documenté | hypothèse [N6]>
- **Priorité** : indispensable | importante | confort | exclue pour cette version
- **Statut** : [PROPOSÉ]
- **Critères** : `EX-01.AC1` <résultat observable> ; méthode : <test, outil, relecture>
- **Dépend de** : <EX, RM, décision, « aucune »>

### Règle métier RM-01 : <titre>

- **Règle** : <formule ou condition sans ambiguïté>
- **Exemple** : <valeurs → résultat>
- **Contre-exemple** : <erreur plausible → résultat faux>
- **Exceptions et bornes** : <égalité, zéro, arrondi, fuseau, droit>

### Droits

| Action | <rôle A> | <rôle B> | Non connecté |
| --- | --- | --- | --- |
| <voir / modifier / supprimer quoi> | oui / ses données / non | | |

**Prêt quand** : une idée par exigence, une source, un critère qui se tranche par oui ou non, aucune contradiction avec une règle verrouillée.

---

Exemple fictif. EX-03 : le système doit prévenir l'emprunteur avant la date de retour. Type : fonction. Source : propriétaire, preuve : hypothèse [N6]. Priorité : importante. `EX-03.AC1` : un prêt à rendre le 12 déclenche un seul rappel le 9 ; méthode : test avec horloge simulée. RM-01 : au plus 2 outils à la fois ; 2 en cours, la 3e demande est refusée ; contre-exemple : compter aussi les prêts déjà rendus.
