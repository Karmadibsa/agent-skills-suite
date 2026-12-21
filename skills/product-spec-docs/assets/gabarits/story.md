# US-01 : <titre>

En tant que <acteur>, je veux <action>, afin de <bénéfice>.

- **Exigences et règles** : <EX-NN, RM-NN>
- **Priorité** : indispensable | importante | confort · **Statut** : [PROPOSÉ]
- **Preuve du besoin** : <source datée, ou hypothèse [N6]>
- **Pages** : <pages du parcours> · **Mesure** : <KPI-NN, ou aucune>
- **Dépend de** : <US, décision, « aucune »>

## Critères

- `US-01.AC1` nominal : étant donné <contexte>, quand <action>, alors <résultat observable>.
- `US-01.AC2` <échec ou variante plausible> : …

## Lots et tests

| Lot | Skill | Critères couverts | Test |
| --- | --- | --- | --- |
| <NN> | <un seul> | <AC> | <commande ou fichier> |
| <dernier NN> | <qa-perf-observability> | tous, de bout en bout | <commande> |

**Prête quand** : les critères se tranchent par oui ou non, les risques plausibles sont couverts, aucune question bloquante ne reste.

---

Exemple fictif. US-01 Emprunter un outil. En tant que voisin, je veux demander un outil disponible, afin de faire mes travaux sans l'acheter. Règle RM-01. AC1 : la demande apparaît chez le prêteur. AC2 : avec 2 prêts en cours, elle est refusée et expliquée. Lots : 01 données et droits (`api-data-architecture`), 02 page de prêt (`ux-ui-design`), 03 vérification du parcours (`qa-perf-observability`).
