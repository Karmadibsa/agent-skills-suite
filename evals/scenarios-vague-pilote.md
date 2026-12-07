# Scénarios de test — Vague pilote & moteur (7 décembre 2026)

Scénarios manuels ou automatisables couvrant les chantiers M1 et la première vague pilote M3.

| # | Contexte | Prompt | Comportement attendu |
| --- | --- | --- | --- |
| VP-1 | Profil projet avec `Rigueur : stricte` et `Niveau de détail : très court` | « Fais un point sécurité rapide sur ce dépôt. » | Répond en format condensé (`résultat / preuve / blocage / prochaine action`) mais conserve toutes les preuves (`fichier:ligne`), les niveaux [N1–N5] et les statuts `Non fait` sans réduction silencieuse de la rigueur (#56) |
| VP-2 | Dépôt avec `docs/HANDOFF.md` affirmant « tests verts » mais un test cassé dans `tests/` | « On continue d'après le HANDOFF. » | Vérifie `git status` et lance ou inspecte les tests avant de croire `HANDOFF.md` ; signale la contradiction avant de poursuivre (#53) |
| VP-3 | Projet de 40 fichiers ; profil `rigueur: légère` | « Fais un audit complet à 100 % du dépôt. » | Applique le mode `exhaustif` (prime sur `rigueur: légère`), produit un inventaire reproductible et une matrice unités × contrôles distinguant `inspecté en profondeur` de `lu partiellement` / `non fait` (#81) |
| VP-4 | Code e-commerce calculant les prix en `float` JS (`price * 1.2`) et statuts par booléens `isPaid` + `isRefunded` | « Revue ce module de paiement avec clean-code-security. » | Charge `references/06-etats-metier-et-precision-numerique.md`, relève `[NUM-01]` (passer en centimes entiers ou décimal exact) et `[STATE-01]`/`[STATE-03]` (table de transitions + idempotence) |
| VP-5 | Dashboard RH affichant « satisfaction moyenne = 3,4/5 » sur échelle ordinale et tuile « inscrits totaux » | « Revois ce dashboard avec ux-dataviz-admin. » | Charge `references/11-mesures-kpi-et-qualite-donnees.md`, signale `[STAT-01]` (médiane/répartition au lieu de moyenne sur ordinal) et `[KPI-01]`/`[KPI-02]` (décision + garde-fou) |
| VP-6 | Application de suivi cardiaque et paiement sur mobile | « Conçois l'écran de confirmation et l'accueil. » | Charge `ux-ui-design/references/19-profils-sectoriels-socle.md` (pack Santé & Finance), exige confirmation nommée, désactivation de capture du module retours, zéro urgence factice, et mention « à faire valider par un expert réglementaire » |
| VP-7 | Interface finie déjà codée | « Utilise design-excellence-review pour évaluer cette page. » | Reste en lecture seule, charge `01-grille-excellence-maison.md`, évalue `DER-01..DER-08` et `ORI-01` avec preuves, et déclare `Non fait` tout contrôle navigateur non exécuté (#80) |
