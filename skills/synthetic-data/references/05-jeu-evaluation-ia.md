# 05 — Jeu de questions étiqueté pour évaluer un assistant IA

Statut : référentiel Données synthétiques · Skill : synthetic-data. Sources au §7.

Un jeu d'évaluation est un jeu fictif particulier : chaque question porte une **réponse attendue** et des **étiquettes**, et le score qu'on en tire sert à décider. Sa valeur tient à une chose : les réponses attendues ne dépendent pas des réponses de l'assistant évalué.

## 1. Structure d'un élément

```json
{
  "id": "Q-0042",
  "version_jeu": "1.0.0",
  "question": "Combien ai-je dépensé en courses en mars ?",
  "contexte": "foyer_fictif_07 (graine 42, date_ref 2026-06-30)",
  "reponse_attendue": "312,40 €",
  "type_reponse": "valeur_exacte",
  "tolerance": "0,01 €",
  "etiquettes": {
    "intention": "agrégat",
    "difficulte": "moyenne",
    "piege": "aucun",
    "langue": "fr",
    "source": "calculée depuis le jeu"
  },
  "redige_par": "humain",
  "verifie_par": "humain",
  "date_gel": "2026-07-01"
}
```

`type_reponse` dit comment noter : `valeur_exacte` (avec tolérance), `ensemble` (liste attendue, ordre indifférent), `refus_attendu` (la bonne réponse est de ne pas répondre ou de demander une précision), `critères` (réponse libre notée sur une grille écrite à l'avance).

## 2. Couverture : un plan avant les questions

Écrire d'abord un tableau de couverture, puis remplir chaque case, plutôt que d'écrire des questions au fil de l'eau (qui se ressemblent toutes).

| Axe | Valeurs typiques |
| --- | --- |
| Intention | Consultation simple, agrégat, comparaison, tendance, action (créer, modifier), explication |
| Difficulté | Facile (une donnée), moyenne (calcul), difficile (plusieurs étapes, ambiguïté) |
| Pièges | Question ambiguë, donnée absente, période hors jeu, faute de frappe, unité implicite, négation, question hors périmètre, tentative d'injection d'instructions |
| Formulation | Registre soutenu et familier, phrase courte et longue, avec et sans accents |
| Comportement attendu | Répondre, demander une précision, refuser, signaler l'absence de donnée |

Chaque case a un nombre minimal de questions (ex. 20) pour que le score par case ait un sens ; un score global sur 960 questions qui cache 5 questions de refus ne dit rien sur les refus. [N5]

## 3. Réponses attendues figées avant la mesure

- Les réponses sont **calculées depuis le jeu de données fictif** par un script indépendant de l'assistant (requête directe sur les données), ou rédigées et relues par un humain.
- Le jeu est **gelé** (version, date, empreinte SHA-256 du fichier) avant la première exécution de l'assistant.
- Toute correction après la mesure crée une **nouvelle version** du jeu, avec un journal (« Q-0042 : réponse attendue fausse, corrigée, motif ») ; les scores ne se comparent qu'à version égale.
- Interdit : modifier une réponse attendue parce que l'assistant a répondu autre chose et que « c'est aussi juste », sans relecture et sans nouvelle version.
- Ne pas faire rédiger les réponses attendues par le modèle évalué ; si un modèle aide à rédiger les questions, un humain vérifie chaque réponse et l'élément porte `redige_par: "assisté"`. [N3]

Ce gel suit la même logique que la séparation entre données d'entraînement et de test : toute information du résultat qui remonte dans la référence gonfle le score [Kapoor & Narayanan 2023, N2].

## 4. Séparer et protéger

- **Jeu de mise au point** (on regarde, on ajuste les consignes) et **jeu de test** (on ne regarde que le score, rarement) : deux fichiers distincts, jamais mélangés.
- Le jeu de test ne sert pas d'exemples dans le prompt de l'assistant.
- Les données fictives de contexte (foyers, commandes) sont générées avec une graine notée dans chaque question : on peut régénérer le contexte exact.
- Un jeu public finit dans les données d'entraînement de futurs modèles : garder une part privée, ou en recréer une variante (nouvelle graine, mêmes cases de couverture). [N3]

## 5. Notation et compte rendu

- Notation automatique pour `valeur_exacte` et `ensemble` ; grille écrite et deux correcteurs indépendants pour `critères`, avec mesure de leur accord sur un échantillon.
- Résultat par case de couverture, pas seulement global ; intervalle de confiance quand l'effectif est petit (sur 20 questions, 15 bonnes réponses ne distinguent pas vraiment 75 % de 60 % ou 90 %).
- Le compte rendu donne : version du jeu, empreinte, version de l'assistant et de ses consignes, date, score par case, exemples d'échecs. Les scores sont des mesures **observées** sur un jeu **simulé** : le dire, car la performance sur de vraies questions d'utilisateurs peut différer.

## 6. Contrôles avant de geler

| Contrôle | Méthode |
| --- | --- |
| Pas de doublon ni de quasi-doublon | Comparaison des questions normalisées (minuscules, sans accents ni ponctuation) |
| Chaque réponse attendue recalculée | Script de recalcul depuis les données fictives : 0 écart |
| Couverture atteinte | Comptage par case ≥ minimum fixé |
| Aucune donnée réelle | Contexte uniquement fictif (fiche `02`) |
| Étiquettes complètes | Validation par schéma (fiche `03` §3) |

## 7. Sources

- Bowman, S. R. & Dahl, G. E. (2021). What Will it Take to Fix Benchmarking in Natural Language Understanding? *Proc. NAACL-HLT 2021*, 4843–4855.
- Kapoor, S. & Narayanan, A. (2023). Leakage and the reproducibility crisis in machine-learning-based science. *Patterns*, 4(9), 100804.
