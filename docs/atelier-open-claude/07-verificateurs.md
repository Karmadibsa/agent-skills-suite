# Les vérificateurs : une IA spécialisée par porte

Statut : proposition. Chaque porte (voir `05-portes-et-checklists.md`) est contrôlée par un **vérificateur** : un agent spécialisé dans son domaine, distinct de celui qui a fait le travail.

## Les règles de tout vérificateur

1. **Celui qui fait ne vérifie pas.** Le vérificateur démarre avec un contexte neuf : la checklist, le projet et les résultats des scripts. Il ne voit pas le raisonnement de l'auteur, pour ne pas en reprendre les angles morts.
2. **Lecture seule.** Il ne corrige rien. Il rend un rapport, et la correction devient une tâche pour un autre agent.
3. **Pas de vert sans preuve.** Chaque point porte un statut (vert, rouge ou non vérifiable) et une preuve : fichier et ligne, mesure, capture, requête réseau. « Non vérifiable » compte comme rouge.
4. **Exhaustif au-delà de la liste.** Après la checklist, il cherche activement ce qu'elle ne couvre pas dans son domaine, et le signale dans une section « hors liste ».
5. **Les scripts d'abord.** Tout ce qu'un script peut mesurer (Lighthouse, EcoIndex, contrastes, liens, champs vides) est mesuré par le script. Le vérificateur lit les résultats et se concentre sur ce qu'une machine ne sait pas juger. C'est plus fiable et ça économise des tokens.
6. **Modèle fort.** La vérification est l'endroit où la qualité se décide : les vérificateurs tournent sur Claude, même quand l'exécution tourne sur de petits modèles dans OpenCode.
7. **Il connaît ses limites.** Il écrit ce qu'il n'a pas pu vérifier (lecteur d'écran réel, validité juridique d'une CGV) et qui doit le faire.

## Qui vérifie quoi

| Porte | Vérificateur(s) | S'appuie sur (skills de la suite) | Outils |
| --- | --- | --- | --- |
| 0. Reprise | **Auditeur de reprise** | `full-project-audit`, `start-here` (reprise) | Mesures de départ, lecture du dépôt |
| 1. Cahier des charges | **Contrôleur de cahier des charges** | `project-discovery-validation`, `product-spec-docs`, `legal-compliance` (données), `ux-art-direction` (DA) | Contrôle de `site.config.json` |
| 2. Découpage | **Contrôleur de découpage** | Méthode de découpage (reprise d'Addy Osmani) | `tasks.md`, dépendances entre fichiers |
| 3. Fin de lot | **Relecteur de lot** et **testeur** | `clean-code-security`, `qa-perf-observability` | `verify`, console, recherche de secrets |
| 4. Prévisualisation | **Testeur de parcours** | `ux-fundamentals-audit` | Navigateur réel sur la prévisualisation |
| 5. Mise en ligne | **Six spécialistes en parallèle**, puis un **greffier** | voir ci-dessous | Tous les scripts de la porte |
| 6. Après | **Contrôleur de production** | `release-deployment`, `maintenance-incident` | Mesures sur la vraie URL |

### Porte 5 : les six spécialistes

Ils travaillent en même temps, chacun sur son domaine, puis le greffier rassemble leurs rapports. La porte n'est verte que si les six le sont.

| Spécialiste | Ce qu'il vérifie | Skill |
| --- | --- | --- |
| **Performance et sobriété** | Lighthouse ≥ 95 / 100 / 100 / 100, EcoIndex A, poids des pages, images, polices, scripts inutiles | `qa-perf-observability` |
| **Accessibilité** | Critères WCAG 2.2 AA et RGAA : clavier, focus, zoom, titres, textes alternatifs, formulaires, contrastes, mouvement réduit. Va au-delà du score Lighthouse | `ux-fundamentals-audit`, `ux-ui-design` |
| **Juridique et données** | Mentions légales, confidentialité, cookies, consentement réel (requêtes réseau), formulaires, CGV si vente | `legal-compliance` |
| **Sécurité et technique** | HTTPS, en-têtes, secrets, dépendances vulnérables, 404, robots, sitemap, partage social, plan de retour arrière | `clean-code-security`, `release-deployment`, `seo-geo` |
| **Identité visuelle** | Le site a **sa propre** direction artistique, fidèle à sa charte : pas une direction de la suite reprise telle quelle, pas d'aspect générique, cohérence sur toutes les pages | `design-excellence-review`, `ux-art-direction` |
| **Contenu** | Aucun texte fictif, aucune fausse preuve (faux avis, faux chiffres), orthographe, liens, cohérence avec `site.config.json` | `ux-ui-design` (anti-slop), `legal-compliance` |

## Format du rapport

```markdown
# Porte 5 — Accessibilité — 2027-01-12

Verdict : ROUGE (2 points bloquants)

| Point | Statut | Preuve |
| --- | --- | --- |
| Lien d'évitement présent et visible au focus | Vert | index.html:12, capture focus-skip.png |
| Menu mobile utilisable au clavier | Rouge | Échap ne ferme pas le menu (nav.js:48) |
| Annonce des erreurs de formulaire | Non vérifiable | Pas de lecteur d'écran disponible : à tester avec NVDA |

## Hors liste
- La carte Google Maps piège le focus clavier (contact.html:80).

## Non vérifié et par qui
- Lecteur d'écran réel : Axel ou un testeur, NVDA sur Windows.
```

## Où vivent les vérificateurs

Un fichier par vérificateur dans la suite (`agents/verif-porte-5-accessibilite.md`, etc.) : son rôle, sa checklist, ses skills, son format de rapport. Claude Code et OpenCode savent tous les deux lancer ce type d'agent décrit en Markdown. Les agents d'Addy Osmani (relecteur, testeur, auditeurs accessibilité, sécurité et performance) servent de point de départ.
