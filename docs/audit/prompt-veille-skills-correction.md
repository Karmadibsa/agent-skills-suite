> 29 novembre 2026 · **Dépassé** : corrige une veille déjà faite. Voir [l'index](../README.md).

# Prompt de correction de la veille (à donner à ChatGPT après un premier rapport)

```text
Ton rapport de veille contient des erreurs importantes. Je les ai vérifiées une par une. Refais le travail en corrigeant ces points et en respectant strictement les règles ci-dessous.

Ce qui n'allait pas :
1. Tu n'as pas lu ma suite. Les phrases que tu lui attribues (« Document all API endpoints », « Achieve consistency in icons », « Always deploy preview ») n'existent dans aucun de ses fichiers.
2. Tu lui reproches des manques qui sont faux : l'accessibilité WCAG est traitée dans une quarantaine de fichiers, l'internationalisation dans skills/ux-ui-design/references/12-coga-humain-ia-ethique-i18n.md, VoiceOver et TalkBack sont cités, OWASP aussi (skills/clean-code-security).
3. Tu as listé des skills inventés ou introuvables (« inconnu », « fictif », « hypothétique », et le dépôt mengto/Agent-Skills, qui n'existe pas).
4. Des chiffres sont faux : AgriciDaniel/claude-seo a environ 33 000 étoiles, pas 465 (ce chiffre est celui d'agamm/claude-code-owasp). Les étoiles « 189 255 » ou « 26 085 » attribuées à des skills d'incidents ne sont pas vérifiables.
5. Des licences sont fausses ou devinées : anthropics/skills n'a pas de licence au niveau du dépôt, yanliudesign/design-style-skill n'en a aucune, uxpilot-ai/user-interview-skill est sous Apache-2.0. Tu as écrit « MIT » sans l'avoir lu.

Règles pour la nouvelle version :
A. Lis réellement ma suite avant de la juger, à partir de ces fichiers bruts (branche main) :
   - https://raw.githubusercontent.com/Karmadibsa/agent-skills-suite/main/README.md
   - https://raw.githubusercontent.com/Karmadibsa/agent-skills-suite/main/skills/start-here/references/index-fiches.md (la liste de toutes les fiches, avec leur contenu résumé)
   - puis chaque SKILL.md : https://raw.githubusercontent.com/Karmadibsa/agent-skills-suite/main/skills/<nom>/SKILL.md pour les 16 noms suivants : start-here, project-discovery-validation, product-spec-docs, ux-ui-design, ux-forms-navigation, ux-dataviz-admin, ux-art-direction, ux-feedback-module, api-data-architecture, clean-code-security, qa-perf-observability, full-project-audit, release-deployment, maintenance-incident, oss-governance, legal-compliance
   - et les fiches references/ utiles à ta comparaison (les chemins exacts sont dans index-fiches.md).
   Si tu ne peux pas ouvrir un fichier, dis-le explicitement et ne juge pas ce que tu n'as pas lu.
B. Toute affirmation sur ma suite cite le chemin du fichier et une phrase recopiée mot pour mot. Pas de citation, pas d'affirmation.
C. Popularité et licence : lis-les à la source (page GitHub du dépôt ou API https://api.github.com/repos/<propriétaire>/<dépôt>, page skills.sh), avec la date de lecture. Licence : le fichier LICENSE ou le champ license du dépôt ; si absent, écris « aucune licence » (ce qui interdit de copier le contenu). N'écris jamais une licence ou un chiffre que tu n'as pas lus.
D. Aucun skill inventé ou générique. Un skill qui n'a pas de dépôt ou de page vérifiable n'apparaît pas dans le rapport. Si un domaine n'a aucun skill sérieux, écris-le simplement.
E. Priorité : l'autonomie de ma suite. Elle doit fonctionner seule, sans dépendre d'aucun skill externe. Pour chaque bonne idée trouvée ailleurs, recommande d'abord de l'intégrer dans ma suite (dans quel fichier, quelle règle, quel critère vérifiable), en respectant la licence : s'inspirer d'une idée est toujours possible, recopier un texte seulement si la licence le permet et avec attribution. Ne recommande « renvoyer vers un skill externe » que pour un sujet très spécialisé (une plateforme, un framework précis) où intégrer ferait doublon, et toujours avec un repli dans ma suite si ce skill n'est pas installé.
F. Les domaines que j'ai vérifiés comme réellement absents ou faibles chez moi : SEO, développement piloté par les tests (TDD), méthode de débogage pas à pas, e-mails transactionnels, IA intégrée à un produit (RAG, embeddings), migration de framework ou de version majeure. Concentre-toi d'abord sur eux : pour chacun, ce que font les meilleurs skills existants (lus, cités), et ce que je devrais intégrer chez moi pour couvrir le sujet de façon autonome.

Format :
1. Synthèse (10 lignes) : les 5 intégrations les plus rentables pour rendre ma suite plus complète et autonome, puis au plus 3 skills externes vers lesquels renvoyer, avec la raison.
2. Pour chaque domaine de la règle F : skills existants (tableau : nom, lien, popularité lue + date, licence lue, ce qu'il fait), puis la proposition d'intégration dans ma suite (fichier, règles, critères de vérification).
3. Pour les autres domaines : seulement les écarts réels, chacun prouvé par une citation de ma suite et une citation ou un lien du skill externe.
4. Ce que tu n'as pas pu lire ou vérifier.
5. Date de la recherche.
```
