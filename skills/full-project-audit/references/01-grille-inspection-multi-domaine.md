# 01 — Grille d'Inspection Multi-Domaine (Audit 360°)

Statut : Référentiel Audit Global V2.2 · Skill : full-project-audit

### 0. Profilage Conditionnel (Adapter l'Audit au Projet)

La liste d'un profil est exacte : c'est elle qu'on compte dans la table « Couverture ». Un contrôle listé mais sans objet y reste, avec sa raison.

| Profil | Contrôles |
| --- | --- |
| Noyau minimal (toujours) | `CHK-GOV-01`, `CHK-GOV-03`, `CHK-SEC-01`, `CHK-SEC-02`, `CHK-ARC-01`, `CHK-ARC-02`, `CHK-QA-01` |
| Web / SaaS | Noyau + `CHK-SEC-03`, `CHK-DAT-01` à `03`, `CHK-QA-02`, `CHK-QA-03` |
| Bureau / CLI local | Noyau + `CHK-DAT-01`, `CHK-DAT-02`, `CHK-QA-03` |
| Ajout : interface graphique | `CHK-UX-01` à `08` |
| Ajout : navigation | `CHK-NAV-01` à `05` |
| Ajout : audit global ou exhaustif | `CHK-GOV-02`, `CHK-GOV-04`, `CHK-PRD-01` |

## Bloc A — Gouvernance, Documentation & Hygiène Git

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-GOV-01 | Exactitude du README.md et démarrage local | README.md, start.bat, start.sh, Makefile, package.json | Commandes ou promesses fausses / non vérifiées |
| CHK-GOV-02 | Mémoire projet & synchronisation | 00 — LIRE EN PREMIER, CHANGELOG.md, docs/adr/, docs/HANDOFF.md | Documentation contredisant le code ou absente |
| CHK-GOV-03 | Propreté du dépôt & dépendances | Fichiers *_old, *_backup, *_v2, code mort, .gitignore, lockfiles | Fichiers morts conservés, .env suivi, lockfile absent |
| CHK-GOV-04 | Cohérence du vocabulaire métier | Noms d'entités dans la doc, l'UI, la base et le code | Synonymes contradictoires pour un même concept |

## Bloc B — Architecture Propre (KISS) & Sécurité (OWASP)

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-SEC-01 | Zéro secret en dur (`SEC-AUDIT-REDACT`) | Code source, configurations, `.env.example`, URLs signées, chaînes de connexion, clés privées, historique Git (mode `--redact` / chemins+lignes sans extrait brut) | Clé API, mot de passe, cookie ou jeton en clair ; restituer uniquement type, `fichier:ligne`, risque et `[REDACTED]` sans valeur ni préfixe/suffixe |
| CHK-SEC-02 | Validation stricte aux frontières | Formulaires, API/IPC, imports de fichiers (CSV, JSON, OFX) | Données externes utilisées sans validation ni bornes |
| CHK-SEC-03 | Injections, accès & dépendances | Requêtes SQL, rendu HTML (innerHTML/XSS), droits d'accès (IDOR), audit dépendances | Concaténation SQL, XSS, accès non vérifié, failles critiques |
| CHK-ARC-01 | Découplage métier / UI | Séparation entre logique métier testable et composants d'affichage | Calculs ou règles métier mélangés dans la vue |
| CHK-ARC-02 | Principe KISS (anti-sur-ingénierie) | Complexité des couches, abstractions, dépendances tierces | Sur-ingénierie inutile ou packages lourds pour un besoin simple |

## Bloc C — Données, Persistance & Contrats API

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-DAT-01 | Typage exact & base locale | Montants financiers, dates UTC, paramètres SQLite (WAL, clés étrangères) | FLOAT/DOUBLE sur l'argent, dates ambiguës, FK désactivées |
| CHK-DAT-02 | Migrations & sauvegardes | Scripts de migration, sauvegarde préalable, export/import | Perte de données possible lors d'une mise à jour |
| CHK-DAT-03 | Contrats d'échange & RGPD | Pagination, format d'erreur structuré, minimisation/effacement des données | Listes non bornées, traces internes exposées, non-conformité RGPD |

## Bloc D — Ergonomie UX/UI, Accessibilité (WCAG 2.2 AA) & Anti-Slop

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-UX-01 | Clarté de l'action & sobriété | Parcours principal, hiérarchie visuelle, absence de slop ou jargon inutile | Écran confus, décoration envahissante, libellés obscurs |
| CHK-UX-02 | États d'interface complets | États vide (empty state), chargement, erreur claire (sans perte de saisie) | Écran blanc, liste vide sans action, formulaire vidé après erreur |
| CHK-UX-03 | Accessibilité clavier & contrastes | Balises sémantiques, navigation Tab/Esc, focus visible, contrastes, statuts | Clic sur <div> non clavier, focus invisible, contraste faible |
| CHK-UX-04 | Responsive & tactile | Affichage mobile/étroit sans défilement horizontal, cibles tactiles | Débordement horizontal ou boutons difficiles à toucher |
| CHK-UX-05 | Sécurité de l’action | Rôle, périmètre visible, contrôle serveur documenté et testé si applicable, confidentialité, annulation et double envoi sur simulation locale | Confondre bouton caché et autorisation, promesse de restauration fictive |
| CHK-UX-06 | Divulgation progressive | Identifier action principale et conséquences visibles, déplier les options rares au clavier, retrouver les erreurs et valeurs après repli | Erreur masquée ou information essentielle inaccessible avant décision |
| CHK-UX-07 | Continuité | Observer déclencheur, déconstruction, repère stable, construction et retour. Vérifier la transition réelle, la sélection, la position, le focus et l’historique | Coupure injustifiée, perte du contexte ou retour à une autre ligne |
| CHK-UX-08 | Interruption et mouvement réduit | Interrompre pendant le mouvement, rejouer sans mouvement, tester l’arrivée tardive d’un résultat et la dernière intention | Retour ignoré, destination fantôme, donnée obsolète, contenu invisible ou bloqué |

Sur toute interface, croiser CHK-UX-01 à 08 avec les changements d’état inventoriés, y compris les panneaux sans URL. Conserver les lignes bloquées. Documenter les deux sens, le clavier et le petit écran. Distinguer résultat (satisfait, écart, inconnu, sans objet motivé) et preuve. Une observation manquante est inconnue. Une entrée CSS ne prouve ni le rendu, ni la sortie. Si le skill `ux-fundamentals-audit` est disponible, réutiliser sa matrice. Rattacher F01–02 à UX-05, F03–05 à UX-03/04, F06 à UX-01/06, F07 et F10 à UX-07, F08 à UX-08, F09 à UX-02.


## Bloc E — Tests, Performance & Observabilité

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-QA-01 | Exécution réelle des tests | Tests unitaires, intégration, E2E ; résultats effectivement obtenus | Tests absents, en échec ou faux positifs / tests instables |
| CHK-QA-02 | Performance & sobriété | Requêtes N+1, grandes listes, stabilité visuelle, traitements inutiles en veille | Lenteurs évitables, sauts de mise en page, boucles inutiles |
| CHK-QA-03 | Logs structurés sans données perso | Format des journaux, gestion des erreurs globales, masquage ([REDACTED]) | Mots de passe, jetons ou données perso écrites dans les logs |

## Bloc F — Alignement Produit

| ID | Contrôle | Ce qu'il faut inspecter | Alerte / Écart |
| --- | --- | --- | --- |
| CHK-PRD-01 | Utilité réelle des fonctionnalités | Cohérence avec le besoin utilisateur et le périmètre validé | Fonctionnalité gadget ou hors périmètre ajoutant de la dette |

## Bloc G — Architecture de l'information (Retour terrain LunAndRun, novembre 2026)

À inspecter systématiquement dès qu'il y a une navigation (site public ou back-office).

| ID | Point de contrôle | Méthode | Critère |
| --- | --- | --- | --- |
| CHK-NAV-01 | Inventaire des entrées de navigation | Lister toutes les entrées de menus, barres et pieds de page | Liste complète dans le rapport |
| CHK-NAV-02 | Doublons et entrées orphelines | Comparer libellés et destinations | Aucun doublon, aucune page inaccessible depuis la navigation |
| CHK-NAV-03 | Coût des tâches fréquentes | Compter les touchers ou clics pour les 3 à 5 tâches les plus fréquentes | Chaque tâche fréquente en 3 actions au plus, ou écart justifié |
| CHK-NAV-04 | Regroupement | Vérifier que les entrées sont rangées par thèmes compris des utilisateurs | Au plus 5 à 7 groupes au premier niveau (heuristique [N3]) |
| CHK-NAV-05 | Proposition | Rédiger 2 options de rangement et une recommandation | Présentes dans le rapport, avec le nombre d'entrées avant et après |
