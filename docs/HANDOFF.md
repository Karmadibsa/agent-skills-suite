# Passation — Agent Skills Suite

Mise à jour : 2 décembre 2026. À lire en premier par toute nouvelle session (autre compte, autre assistant) qui reprend le projet.

## 1. Où on en est

- **Dépôt** : https://github.com/Karmadibsa/agent-skills-suite, clone local dans `C:\Users\mompe\Desktop\ProjetCode\Outils\Agents-skill-suite\repo`.
- **Branches** : on travaille sur `dev`, puis on avance `main` en avance rapide (`git merge --ff-only dev`) et on pousse les deux, **seulement quand le propriétaire le demande**. Dernier état poussé : `main` = `dev` = `d04ba8f`.
- **22 skills**, 94 fichiers de référence (dont 4 copies synchronisées du registre 00B et un index généré), environ 110 000 mots.
- **Installation locale** : les 22 skills sont copiés dans `~/.claude/skills/` et identiques au dépôt (mis à jour le 5 décembre 2026) (le skill `find-skills` du propriétaire y est aussi, ne pas y toucher). Codex n'a pas la suite.
- **Site** : `website/` (statique), identité « éditoriale claire ». Domaine `agent-skills-suite.am-creative.fr` sur Netlify. Le propriétaire a relié Netlify au dépôt le 3 décembre 2026, mais le site en ligne servait encore une ancienne version (« Seize skills ») : vérifier la branche publiée (`main`), l'absence de verrou de publication et le journal du dernier déploiement (voir section 6). Mentions légales : `website/mentions-legales.html` (éditeur particulier non professionnel, hébergeur Netlify).
- **Bibliothèque de composants** : `website/composants/` (page « Bibliothèque », hors menu et `noindex`), 20 composants prêts avec démo, code, prompt, lot de prompts et copie « Tout en un fichier ». Source unique : `catalog.js` (JSON strict), vérifié par `scripts/check_components.py`. En attente de la validation visuelle du propriétaire avant d'ajouter la page au menu.
- **Module « Bug ou idée ? »** : `website/feedback/` sur l'accueil et la bibliothèque, actif seulement en local ou avec `?retours=1`. Les retours s'exportent en ZIP depuis « Mes retours ».
- **Licence** : contenus en CC BY-NC-SA 4.0 (usage non commercial, licence commerciale sur demande par issue), scripts et code du site en MIT, nom et logo réservés.

## 2. Les 22 skills

| Skill | Rôle |
| --- | --- |
| `start-here` | Point d'entrée : diagnostic, profil `.agents/profile.md`, aiguillage via l'index généré `references/index-fiches.md` ; fiches sessions en parallèle et retour d'expérience |
| `project-discovery-validation` | Cadrage produit, anti-complaisance, roadmap, prototypes HTML |
| `product-spec-docs` | Spécifications, règles métier, Gherkin, ADR, lots, « À regarder » |
| `ux-ui-design` | Socle UX : registre 00B, cognition, accessibilité, anti-slop, icônes (fiche 13), maquette HTML avant code |
| `ux-forms-navigation` | Formulaires, navigation, listes, kanban, mobile/desktop, composants maison en option |
| `ux-dataviz-admin` | Graphiques, dashboards, back-office |
| `ux-art-direction` | Identité visuelle, « signature propre » (anti pâte IA), délimitation sans cartes, thème sombre |
| `ux-feedback-module` | Module « Bug ou idée ? », mode recette par un testeur |
| `ux-motion-design` | Motion design : niveaux sobre / expressif / spectaculaire, système de mouvement, recettes sans dépendance, accessibilité et performance |
| `ux-component-library` | Bibliothèque de composants (`website/composants/`, page non listée) : piocher, reproduire depuis une capture (`inbox/`, ignoré par Git), ajouter avec fiche, démo, recette et prompt ; vérifié par `scripts/check_components.py` |
| `api-data-architecture` | Schéma, migrations, API, RGPD, transactions ACID (fiche 04) |
| `clean-code-security` | KISS, SOLID mesuré (fiche 04), OWASP, agent IA en production (fiche 05) |
| `qa-perf-observability` | Tests, Core Web Vitals, observabilité, checklist avant lancement |
| `full-project-audit` | Audit 360°, bloc architecture de l'information, lots « maquette d'abord » |
| `release-deployment` | SemVer, CI, rollback, « À regarder », recette par testeur |
| `maintenance-incident` | Incidents, statut « traité » après mise en production, sauvegarde manuelle |
| `oss-governance` | Licences, dépendances, SECURITY.md |
| `legal-compliance` | Mentions légales, RGPD, cookies, CGU, CGV, droit à l'image (fiche 05) |
| `presentation-html` | Pitchs et soutenances HTML, moteur `assets/starter.html` 1.3 et script de recette `assets/recette.mjs` ; registres sobre / éditorial / spectaculaire (fiche 04), script modifiable en équipe (fiche 02 §5) |
| `decision-reporting` | Documents pour décideur : Minto et SCQA, mémo de décision, rapport vert / orange / rouge, version direction d'un audit ; gabarit `assets/one-pager.html` et sa recette d'impression |
| `academic-writing` | Écrits académiques : matrice des consignes, sources vérifiées, APA 7, gabarit Word, script `assets/verifier_livrable.py`, retours du tuteur, intégrité et usage de l'IA |
| `synthetic-data` | Fausses données cohérentes : distributions, invariants, graine reproductible, formats de test publiés, étiquette « fictif » ; générateur `assets/generer_foyers.py` |

## 3. Règles de fonctionnement du dépôt

- **Bloc commun** : `shared/skill-preamble.md` est recopié dans chaque `SKILL.md` entre les marqueurs `suite:preamble`. Ne jamais l'éditer dans un `SKILL.md` : modifier la source, puis lancer `python scripts/check_skills.py --fix`.
- **Registre 00B** : la source est `skills/ux-ui-design/references/00B-registre-central-regles.md` ; ses 4 copies (skills UX) sont régénérées par `--fix`.
- **Index** : `skills/start-here/references/index-fiches.md` est généré par `--fix` à partir des tables de routage. Une nouvelle fiche doit avoir sa ligne `| references/xx.md | … |` dans la table du `SKILL.md`.
- **Autonomie** : un skill installé seul doit rester complet. Ne jamais écrire dans le bloc commun un chemin `references/…` d'un autre skill (le vérificateur le prend pour une fiche locale manquante).
- **Vérifications avant tout commit** :
  ```bash
  python scripts/check_skills.py --fix
  python scripts/check_skills.py --strict      # exige PyYAML
  python scripts/test_check_skills.py
  node --check website/app.js
  ```
  La CI GitHub (`.github/workflows/check-skills.yml`) lance les mêmes contrôles sur `main` et `dev`.
- **Mettre à jour l'installation locale** après une modification de skill :
  ```bash
  cd skills && for s in */; do s=${s%/}; mkdir -p ~/.claude/skills/$s; cp -r "$s/." ~/.claude/skills/$s/; done
  ```
  puis comparer avec `diff -rq --strip-trailing-cr`.
- **Chiffres du site** : la section « Sous le capot » de `website/index.html` (nombre de skills, de fiches, de mots, largeurs `.seg-1/2/3` dans `styles.css`) est à recalculer quand on ajoute des fiches. Périmètre : `SKILL.md` + `references/`, hors copies du registre et index généré, bloc commun compté une fois.
- **Fins de ligne** : Git normalise en LF (`.gitattributes`) ; les avertissements « CRLF will be replaced » sont normaux sous Windows.
- **Style des textes** : français simple, phrases courtes, pas de jargon inutile ; chaque règle porte son niveau de preuve [N1]–[N6] et un critère de recette ; aucune source ni chiffre inventé.

## 4. Habitudes du propriétaire

- Préfère qu'on fasse un point argumenté avant les gros changements, puis qu'on fasse tout d'un coup une fois validé.
- Valide le rendu en local (`start.bat` à la racine, puis http://localhost:8080) avant de pousser.
- Demande explicitement le push (« push both » = pousser `dev` puis avancer et pousser `main`).
- Veut une suite **autonome** : les skills externes ne sont que des compléments facultatifs.
- Icônes SVG, jamais d'emoji ; maquette HTML avant le code.

## 5. Historique récent (du plus récent au plus ancien)

1. Icônes SVG au lieu des emojis, maquette HTML pour toute nouvelle interface.
2. Skill `presentation-html` et son moteur (testé par script : navigation, étapes, sommaire, présentateur, chrono, synchronisation deux écrans, prompteur).
3. Retour d'expérience en fin de chantier (bloc commun, fiche `start-here`, modèle d'issue).
4. Prompts de veille ChatGPT (`docs/audit/prompt-veille-skills*.md`).
5. Retour terrain LunAndRun appliqué (6 lots).
6. Fiches SOLID et ACID.
7. Licence CC BY-NC-SA 4.0.
8. Site : identité éditoriale claire, polices Fraunces et Atkinson Hyperlegible hébergées, avant/après réel, logo « crochets ».
9. Skill `legal-compliance`, découpage de `ux-ui-design` en 5 skills, index global.
10. Corrections des audits Codex et Antigravity.
11. `presentation-html` 1.1.0 (retour d'expérience « slop IA », 6 points) : starter réduit au moteur avec thème provisoire neutre, archétypes de composition, focus progressif `data-f`, morphing dans un bloc et coupe franche entre blocs, graphiques honnêtes, recette automatique `deckAudit()`, sources scientifiques vérifiées en ligne (fiche 01 §11). Rendu vérifié dans le navigateur.

## 6. Reste à faire

| Priorité | Tâche | Détail |
| --- | --- | --- |
| Haute | Faire publier `main` par Netlify (propriétaire) | Dépôt relié, mais le site en ligne restait ancien le 3 décembre 2026. Netlify > Deploys : branche de production `main`, publication non verrouillée (« Stop auto publishing » désactivé), dernier déploiement réussi ; publish `website` (déjà dans `netlify.toml`) |
| Haute | Valider la bibliothèque (propriétaire) | Parcourir les 20 démos en local (`start.bat`, puis `/composants/`), envoyer l'archive de « Mes retours ». Ensuite : ajouter la page au menu, retirer `noindex` |
| Haute | Attendre le rapport ChatGPT corrigé | Prompt dans `docs/audit/prompt-veille-skills-correction.md`. Revérifier chaque citation et chiffre avant d'intégrer |
| Haute | Combler les vrais manques | Fiche SEO et fiche TDD dans `qa-perf-observability`, méthode de débogage dans `maintenance-incident` |
| Moyenne | Capitaliser les retours | Méthode inspirée de `learn-taste` (Emil Kowalski) : corrections → règles avec leur pourquoi dans le profil projet |
| Moyenne | Aiguillage vers des skills externes | Table besoin → skill externe → repli interne dans `start-here`, avec contrôle de sécurité et de licence avant installation |
| Moyenne | Vérification automatique de l'interface | Script de contrôle (contraste, cibles tactiles, débordement à 320 px, zones vides, sans JavaScript, mouvement réduit), inspiré de taste-skill. Gros chantier |
| Basse | Fiche textes anti-slop, plans de page par type d'activité, une règle par fichier classée par impact | Idées tirées de taste-skill et Vercel |
| Basse | Plus tard | E-mails transactionnels, IA intégrée au produit (RAG), migration de framework |
| À vérifier | Fiches juridiques | Points marqués « à vérifier » (numérotation LCEN après la loi SREN, résiliation en trois clics, champ de l'accessibilité obligatoire) à contrôler sur Légifrance |

## 7. Fichiers utiles

- `README.md` : présentation publique et installation.
- `docs/identite-visuelle.md`, `website/brand/` : logo, palette, typographie.
- `docs/refonte-vitrine.md` : décisions et vérifications du site.
- `docs/audit/` : prompts d'audit (Codex, Antigravity, audit complet d'un autre projet) et de veille.
- `evals/scenarios.md` : scénarios de test manuels des skills.
- `website/composants/catalog.js`, `skills/ux-component-library/` : bibliothèque de composants et son skill (format et pièges de recette dans la fiche 02).
- Configuration d'aperçu local hors dépôt : `C:\Users\mompe\Desktop\ProjetCode\Outils\Agents-skill-suite\.claude\launch.json` (serveurs `vitrine` sur 8080 et `deck` sur 8091).

## 8. Prompt de reprise pour la nouvelle session

```text
Je reprends le projet Agent Skills Suite. Lis d'abord docs/HANDOFF.md dans C:\Users\mompe\Desktop\ProjetCode\Outils\Agents-skill-suite\repo, puis vérifie l'état (git status, git log -5, python scripts/check_skills.py --strict). Fais-moi un point en quelques lignes sur ce qui est en cours et la prochaine tâche que tu proposes dans la section « Reste à faire », puis attends mon accord.
```
