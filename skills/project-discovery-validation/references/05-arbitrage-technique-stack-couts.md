# 05 — Arbitrage Technique, Stack, Coûts & Build vs Buy

Statut : Référentiel Discovery & Roadmap V2.0 · Skill : project-discovery-validation

## 1. Principe : La Technologie Sert le Problème (Jamais l'Inverse)

L'architecture découle des contraintes métier, de la valeur pour l'utilisateur et de ce qu'il faudra exploiter. Une pile complexe adoptée trop tôt coûte cher avant même de savoir si le produit intéresse.

### Principes Fondateurs

- Boring Technology First : Prioriser des technologies éprouvées, stables et maîtrisées. Garder le risque technique pour le cœur de valeur. (Source : Dan McKinley, Choose Boring Technology).

- Local-First Architecture : Favoriser le traitement et la rétention des données au plus près de l'utilisateur (client-side, stockage local). La synchronisation cloud ne doit être qu'une option d'extension et non un prérequis de fonctionnement. (Source : Kleppmann et al., Local-First Software, 2019).

- Loi de Tesler (Conservation de la Complexité) : Toute application possède une quantité inhérente de complexité qui ne peut être réduite. Le choix d'ingénierie détermine uniquement qui la supporte : le développeur, le système ou l'utilisateur. L'arbitrage technique doit transférer cette complexité vers l'infrastructure la plus simple à maintenir.

## 2. Grille d'Arbitrage d'Architecture (5 Questions Structurantes)

Avant de valider tout composant d'une stack technique, l'équipe produit et ingénierie doit formaliser les réponses aux 5 questions ci-dessous :

### Question 1 : Local-First vs Cloud / Sync

- Question : L'utilisateur a-t-il réellement besoin d'un serveur distant et d'une authentification centralisée dès le Jalon 1 ?

- Arbitrage : Si les données peuvent être traitées localement via SQLite (WASM), IndexedDB ou des fichiers locaux (.json, .csv, .md), le serveur distant doit être différé.

- Bénéfices : pas de latence réseau, pas de serveur à payer, moins de données à protéger (cela ne dispense pas de vérifier le RGPD).

### Question 2 : Coût Récurrent & TCO (Total Cost of Ownership)

- Question : Quel est le coût fixe mensuel (infrastructure, bases de données managées, API payantes, stockage) si le projet tourne pendant 3 ans avec une charge modérée ?

- Cible par défaut (profil) : viser 0 € de coût fixe infrastructure tant que le besoin d'un serveur central n'est pas techniquement prouvé.

- Stratégie : Privilégier par défaut les offres gratuites d'hébergement statique ou serverless : Netlify, Vercel, Cloudflare Pages et GitHub Pages (déploiement continu automatique à chaque git push, certificat HTTPS inclus, 0 €/mois pour les sites vitrines, prototypes HTML, PWA et frontends statiques).

- Bonnes pratiques : Avant de dépendre d'une offre gratuite, lire ses limites (bande passante, exécution) et ses conditions d'usage : par exemple, l'offre *Hobby* de Vercel est réservée à un usage non commercial.

### Question 3 : Dépendances Externes & Risque de Panne

- Question : Quelle est la résilience du système face à la panne, au changement de tarif ou à l'arrêt d'une API tierce ?

- Arbitrage : Tout service externe constitue un point de défaillance unique (SPOF) et un risque financier.

- Règle : Isoler les API tierces derrière des interfaces d'abstraction et prévoir un mode dégradé ou un repli local (fallback).

### Question 4 : Portabilité des Données & Anti-Lock-in

- Question : L'utilisateur peut-il récupérer l'intégralité de ses données en un clic sans perte d'information ?

- Règle : L'application doit supporter l'export immédiat dans un format standard ouvert (JSON, CSV, Markdown, dump SQLite). Aucun format propriétaire non documenté ne doit être utilisé pour le stockage principal.

### Question 5 : Compatibilité avec les Compétences de Maintenance

- Question : La stack choisie permet-elle une maintenance rapide par un développeur isolé ou un assistant IA ?

- Arbitrage : Éviter les frameworks exotiques ou trop récents. Préférer des écosystèmes bien documentés (par exemple TypeScript, React, Python, Tailwind, SQLite) et ce que l'équipe sait déjà maintenir.

## 3. Matrice Build vs Buy / Open Source (Coder vs Réutiliser)

| Catégorie de Fonctionnalité | Stratégie Recommandée | Type de Solution / Exemples | Condition d'Arbitrage |
| --- | --- | --- | --- |
| Composants UI / Accessibilité | BUY / USE | Radix UI, Shadcn/UI, TailwindCSS | Réutiliser plutôt que recoder la gestion du focus, les attributs ARIA et le rendu de base. |
| Visualisation & Graphiques | USE | Recharts, Chart.js, Tremor | Utiliser des bibliothèques clés en main pour l'affichage de métriques. |
| Édition de Texte / WYSIWYG | USE | Tiptap, Lexical, CodeMirror | Ne pas écrire son propre moteur d'édition de texte sans raison très forte. |
| Traitement & Parsing Fichiers | USE | PapaParse (CSV), JSZip, PDF-lib | Exploiter les parsers open-source testés par la communauté. |
| Logique Métier Spécifique | BUILD | Algorithmes propriétaires, règles métiers | Coder sur mesure uniquement la brique apportant la valeur différenciante. |

### Règles Opérationnelles (DO)

- DO : Vérifier la licence logicielle des dépendances (MIT, Apache 2.0, BSD prioritaires ; GPL/AGPL soumises à validation).

- DO : Évaluer l'activité des dépôts open source (repère : commits récents, issues traitées, communauté active).

- DO : Maintenir un inventaire strict des packages installés et auditer régulièrement les vulnérabilités (npm audit, Snyk).

### À éviter (DON'T)

- DON'T : Ne pas développer un moteur de rendu ou un parser complexe sur mesure si une solution robuste existe sur le marché.

- DON'T : Ne pas déployer une architecture microservices ou multi-serveurs pour un produit en phase d'exploration ou de validation.

- DON'T : Ne pas lier l'application à un service Cloud propriétaire empêchant l'exécution en environnement local.

## 4. Grille de Validation QA (Checklist de Contrôle Technique)

Avant de développer ou de déployer un jalon, passer la grille. Un écart est permis s'il est justifié et noté.

| N° | Point de Contrôle | Critère d'Acceptation | Statut |
| --- | --- | --- | --- |
| 1 | Justification Stack | La stack repose sur des technologies éprouvées et maîtrisées. | [ ] Validé |
| 2 | TCO Infrastructure | Le coût fixe mensuel du Jalon 1 respecte le budget (0 € par défaut). | [ ] Validé |
| 3 | Architecture Données | Le modèle favorise le Local-First ; l'application reste fonctionnelle sans connexion serveur si applicable. | [ ] Validé |
| 4 | Reversibilité & Export | Une fonction d'export complet des données (format .json ou .csv) est opérationnelle. | [ ] Validé |
| 5 | Conformité Licences | Les dépendances ont une licence permissive (MIT, Apache, BSD), ou une exception vérifiée et notée. | [ ] Validé |
| 6 | Absence de Sur-Ingénierie | Aucun composant générique (authentification, UI complexe, parsers) n'a été codé sur mesure sans justification. | [ ] Validé |
| 7 | Abstraction Services | Toutes les API tierces payantes ou instables sont isolées derrière une couche d'interface d'inversion de dépendance. | [ ] Validé |

## 5. Validation de l'arbitrage

Noter qui a décidé et la date.
