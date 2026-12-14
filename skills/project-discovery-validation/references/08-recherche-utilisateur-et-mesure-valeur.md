---
title: Recherche utilisateur réelle et mesure de valeur post-lancement
issues: "#77, #111, #122"
---

# Recherche utilisateur réelle et mesure de valeur

Complète `06` (prototypes HTML). Évite de prendre une validation interne, un passage Playwright ou une simulation de persona par IA pour une preuve d'usage auprès de vraies personnes.

## 1. Recherche utilisateur fondée sur les preuves (`[UXR-01..03]`)

- **[UXR-01] Hiérarchie stricte des signaux UX [N3]** : classer et étiqueter chaque constat sans les mélanger :
  1. **Observation terrain de vrais utilisateurs** (entretien passé sur faits vécus, test d'utilisabilité sur tâche) ;
  2. **Audit heuristique / revue experte** (`ux-fundamentals-audit`, `design-excellence-review`) ;
  3. **Contrôles techniques automatisés** (axe-core, `slop_check`, Playwright) ;
  4. **Avis du propriétaire** ou **simulation de persona par IA** (`[N6]` hypothèse à valider, jamais une preuve comportementale).
- **[UXR-02] Test d'utilisabilité léger (5 participants par segment distinct) [N3]** : donner un scénario réaliste sans prononcer les mots de l'interface ; demander à voix haute ; noter sans aider **les blocages, hésitations, erreurs et contournements** (Nielsen, Krug, *The Mom Test*). Corriger avant de généraliser.
- **[UXR-03] Service Blueprint minimal [N3]** : pour un parcours multi-étapes (réservation, dossier, support), cartographier avant de coder : *action usager → point de contact visible → traitement en coulisse / outil tiers → moment de panne ou d'attente*.

## 2. Mesure de valeur post-lancement respectueuse RGPD (`[VAL-01..02]`, #122)

- **[VAL-01] Une hypothèse → une mesure utile → un seuil de décision [N1, N4]** : pour chaque fonctionnalité majeure livrée, consigner avant lancement : *ce qu'elle doit améliorer* (ex. taux d'achèvement d'une tâche, délai réel), *la métrique agrégée minimale sans PII ni traceur publicitaire* (ou comptage serveur/base déjà existant), et *le seuil à 30 jours qui décide de garder, simplifier ou retirer*.
- **[VAL-02] Honnêteté d'attribution [N2]** : ne jamais présenter une simple corrélation ou tendance avant/après comme une preuve causale sans protocole comparatif propre.

## 3. Contre-exemples & recette

- **À rejeter** : affirmer « validé par les utilisateurs » après 3 passages de Playwright ou un jeu de 5 personas simulés par LLM ; poser un traceur marketing global « pour voir plus tard ».
- **Recette** : 1 fiche de test précisant les tâches réelles observées (ou statut `Non fait — aucun utilisateur réel observé`) + 1 critère de valeur post-lancement sans donnée personnelle.
