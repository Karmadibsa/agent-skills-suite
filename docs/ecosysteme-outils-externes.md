# Écosystème d'outils et dépôts externes (veille curatée)

Référentiel séparé des `SKILL.md` pour garder la fenêtre de contexte légère. Toujours vérifier la licence, la maintenance active et l'absence de dépendance inutile avant toute intégration dans un projet réel.

## 1. Design, UI et standards web

| Dépôt / outil | Rôle utile | Garde-fou d'usage |
|---|---|---|
| `GoogleChrome/modern-web-guidance` | Bonnes pratiques HTML/CSS/DOM modernes (`<dialog>`, Popover, View Transitions, `<details>`, Baseline) | Vérifier la cible Baseline du projet |
| `google-labs-code/design.md` | Maintenir un fichier `DESIGN.md` persistant lu par l'assistant entre sessions | Ne jamais copier un thème tiers (`[ORI-01]`) |
| `VoltAgent/awesome-design-md` | Exemples de structure `DESIGN.md` par famille visuelle | Étudier le format, ne jamais cloner une marque existante |
| `google-labs-code/stitch-skills` | Prototypage / génération d'écrans dirigée par spec design | Toujours repasser par `slop_check.mjs` / `code_check.mjs` |
| `a2ui-project/a2ui` | Réponses d'agent rendues en composants UI structurés plutôt qu'en texte brut | Valider chaque composant côté client (zéro code injecté) |
| Références & briques code (`inspora.design`, `uizze.com`, `ibelick/extract-taste`, `transitions.dev`) | Extraire l'ADN visuel de vraies références et partir de vrais composants en code plutôt que d'un écran vierge (système Machina `@EXM7777`) | Ne jamais recopier de marque/actifs (`[ORI-01]`) ; vérifier les licences et repasser `slop_check.mjs` / `code_check.mjs` |
| Finition & ergonomie (`jakubkrehel/make-interfaces-feel-better`, `emilkowalski/skills`, `aiforui.dev/polish`) | Rayons concentriques (`S32`), chiffres tabulaires, boucle navigateur « Break the UI » en 5 passes et physique `ease-out` | Règles intégrées directement dans `ux-ui-design` (`15`, `18`, `20`) et `ux-motion-design` |

## 2. Débogage navigateur & QA

| Dépôt / outil | Rôle utile | Garde-fou d'usage |
|---|---|---|
| `ChromeDevTools/chrome-devtools-mcp` | Inspection DOM, erreurs console, réseau et captures en direct via MCP pour fermer la boucle de correction | Ne pas confondre inspection ad-hoc et suite E2E reproductible (Playwright) |

## 3. Architecture d'agents & skills complémentaires

| Dépôt / outil | Rôle utile | Garde-fou d'usage |
|---|---|---|
| `google-research/harness2` | Boucles d'auto-évaluation et d'amélioration contrôlée de harnais d'agents | Geler un jeu d'eval fixe avant toute retouche (`[EVL-01]`) |
| `google/elephant-goldfish-model` | Séparation stricte planificateur / exécuteur-vérificateur | Vérifier les sorties réelles, pas seulement l'accord verbal |
| `google/adk-python` | Construction modulaire d'agents et outils en Python | Préférer un script simple tant qu'un agent dédié n'est pas prouvé utile |
| `a2aproject/A2A` | Protocole d'interopérabilité inter-agents | Justifier le coût réseau/latence avant de distribuer |
| `google/artemis` | Pilotage et test sur appareil Android réel | Isoler les données sensibles avant session automatisée |
| `google-gemini/gemini-cli`, `addyosmani/agent-skills`, `google/skills`, `google-gemini/demolab`, `googleworkspace/cli` | CLI, collections de skills de référence et automatisation Workspace | Auditer permissions, portées OAuth et licences avant activation |

## 4. IA locale, extraction & prévision

| Dépôt / outil | Rôle utile | Garde-fou d'usage |
|---|---|---|
| `google/langextract` | Extraction structurée avec ancrage vers le texte source | Re-valider par schéma côté code (`[PRM-02]`) |
| `google-research/timesfm` | Prévision sur séries temporelles par modèle fondation | Toujours afficher intervalle d'incertitude et base de comparaison (`[INC-01]`) |
| `google-ai-edge/mediapipe`, `google-ai-edge/gallery` | Vision caméra (mains/visage) et inférence LLM locale hors réseau sur mobile | Vérifier consentement caméra/RGPD `[N1]` et poids embarqué |
