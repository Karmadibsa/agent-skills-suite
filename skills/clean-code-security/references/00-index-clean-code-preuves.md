# 00 — Principes et niveaux de preuve (`clean-code-security`)

Standards de référence : ISO/IEC 25010:2023 (caractéristiques de qualité, pas de seuils de lignes), [OWASP Top 10:2025](https://owasp.org/Top10/2025/), OWASP API Security Top 10 (2023), [OWASP ASVS 5.0](https://owasp.org/www-project-application-security-verification-standard/), NIST SSDF SP 800-218 v1.1, OpenSSF Scorecard. Les catégories du Top 10 sont des familles de risques ; les CWE désignent des faiblesses précises (CWE-798, CWE-89, CWE-79, CWE-22).

## 1. Objectif

Une application bien pensée et bien dessinée échoue quand même si son code devient impossible à maintenir, contient une faille ou ne se lance pas. Viser :

- **Simplicité** (KISS) : un code simple se relit, se teste et se sécurise mieux qu'une architecture abstraite.
- **Sécurité par défaut** : aucune confiance dans les données entrantes, aucun secret dans les sources, moindre privilège, plusieurs barrières.
- **Dépôt propre** : pas de fichiers morts, un historique lisible, un lancement local documenté.

## 2. Niveaux de preuve

- [N1] Loi ou exigence réglementaire vérifiée (ex. RGPD art. 32, sécurité des traitements).
- [N2] Principe établi : moindre privilège (Saltzer et Schroeder), défense en profondeur, séparation des préoccupations (Dijkstra), minimisation.
- [N3] Référentiel de sécurité reconnu : OWASP, NIST SSDF, OpenSSF Scorecard.
- [N4] Convention d'ingénierie : KISS, DRY mesuré, seuils de revue inspirés de *Clean Code* et *Code Complete*, Conventional Commits, SemVer.
- [N5] Style propre au langage et à ses outils (ESLint/Prettier, Ruff, rustfmt/Clippy).
- [N6] Optimisation ou refactoring à valider par une mesure.

## 3. Fiches

La table de routage du `SKILL.md` dit quelle fiche charger.

## 4. Grille de revue

À passer avant de fusionner.

1. **Métier séparé de l'interface** [N2, N4] (fiche `01`).
2. **Pas de sur-abstraction** [N4] : ni métaprogrammation inutile ni complexité anticipée ; les seuils de longueur et d'imbrication sont des signaux de revue, pas des exigences ISO.
3. **Aucun secret** dans le code ni dans l'historique Git [N1, N3] (fiche `02`).
4. **Entrées validées** aux frontières [N3] (fiche `02`).
5. **Pas de fichiers morts** ni de code commenté [N4] (fiche `03`).
6. **Lancement local** reproductible par un nouveau venu, avec les fichiers de verrouillage [N4] (fiche `03`).
7. **Tests exécutés et au vert** [N4].
