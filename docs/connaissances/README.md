# Base de connaissances · Agent Skills Suite (`docs/connaissances/`)

Version du 14 décembre 2026 · Issues liées : [#123](https://github.com/Karmadibsa/agent-skills-suite/issues/123) (vulgarisation) et [#228](https://github.com/Karmadibsa/agent-skills-suite/issues/228) (export RAG & NotebookLM).

Ce dossier rassemble en **6 cahiers autonomes, vulgarisés et sourcés** l'ensemble des principes, arbitrages techniques, sciences de l'interface et mécanismes tirés de notre veille (y compris l'audit code source des 14 dépôts `#229` et le skill candidat `seo-geo` `#233`). Chaque cahier rappelle les **identifiants exacts de règles** (`[ACC-01]`, `[ENG-02]`, `[ARCH-01]`…) et les **niveaux de preuve** `[N1]`–`[N6]`, sans mélanger norme légale, science publiée et préférence éditoriale.

---

## 1. Sommaire des 6 cahiers

| Cahier | Thèmes couverts | Skills sources |
|---|---|---|
| [01 — Perception, cognition, ergonomie & confiance](01-perception-cognition-et-confiance.md) | Gestalt, psychophysique, typographie cognitive (`1.4.12`), ergonomie temporelle & `INP`, modèles mentaux (Norman), *slips* vs *mistakes*, inclusion universelle, confiance calibrée (Lee & See), psychologie des couleurs sans stéréotypes | `ux-ui-design` (`20`, `21`, `23`, `24`), `ux-art-direction` (`09`) |
| [02 — Navigation, écriture, i18n, UI d'agents & anti-patterns](02-navigation-ecriture-i18n-et-ui-ia.md) | Architecture de l'information, wayfinding (4 repères), UX writing en 3 temps, i18n/CLDR/RTL vérifiable, design d'interfaces IA & observabilité d'agents (`[AIUI-01..04]`), 22 anti-patterns UX | `ux-forms-navigation` (`13`), `ux-ui-design` (`07`, `12`) |
| [03 — Motion, moteurs d'animation, matières optiques & 14 dépôts](03-motion-moteurs-matieres-et-14-repos.md) | 12 principes d'animation transposés, raccords cinéma, matières optiques (`Liquid Glass`, `Acrylic`, `Mica`), design génératif borné, et **mécanique interne des 14 dépôts** (`Motion`, `Anime.js`, `Ola`, `Konva`, `Motion Canvas`, `affectUI`, etc.) | `ux-motion-design` (`04`, `05`), `ux-art-direction` (`12`), audit `#229` |
| [04 — Ingénierie, architecture, données, temps réel & résilience](04-ingenierie-architecture-donnees-et-resilience.md) | Monolithe modulaire, graphes DAG, dette/DevEx, systèmes distribués, loi de Little/files d'attente, DDD pragmatique, algorithmique & concurrence (`AbortController`, `409`), pipelines idempotents, contrats API & RGPD, séries temporelles/incertitude, FinOps, RAM 3 clichés, builds reproductibles & config *fail-fast* | `clean-code-security` (`09`, `10`), `api-data-architecture` (`06`), `ux-dataviz-admin` (`14`), `qa-perf-observability` (`02`), `release-deployment` (`01`) |
| [05 — Méthode, excellence, marque, atlas & collaboration IA](05-methode-excellence-marque-et-collaboration-ia.md) | 8 principes maison (`EXC-01`), évaluation positive & `HEART`, processus créatif Double Diamond, co-conception réelle vs personas simulés, *Distinctive Brand Assets*, atlas des référentiels 4 couches, gouvernance scientifique `[KNOW-01..05]`, qualité composants (`CQF`/`CDS`), `AdvancedFilterBuilder`, paliers d'autonomie IA & capitalisation | `design-excellence-review`, `project-discovery-validation`, `brand-ui-redesign`, `ux-component-library`, `start-here` |
| [06 — SEO technique vérifiable & GEO honnête *(candidat #233)*](06-seo-technique-et-geo-honnete.md) | HTML initial indexable, métadonnées, `canonical`/`hreflang`, `robots.txt` (recherche vs entraînement IA) & `sitemap.xml`, `Schema.org` JSON-LD 1:1, citabilité éditoriale, statut `[N6]` de `llms.txt` et liste noire anti-slop SEO | `seo-geo` (`00`–`04`) *(candidat soumis à audit)* |

---

## 2. Grille de lecture des niveaux de preuve (`[N1]`–`[N6]`)

- **`[N1]` Obligation / norme officielle** : WCAG 2.2 AA, RGPD Art. 5 & 25, DSA Art. 25. Non négociable dans son périmètre d'application.
- **`[N2]` Résultat scientifique publié** : strictement borné à sa méthode, sa population et ses limites (ex. Fitts, Hick, Wagemans, Legge & Bigelow, Elliot & Maier, Lee & See, Norman).
- **`[N3]` Recommandation empirique reconnue** : NN/g, WAI-ARIA APG, ISO 9241-210 (notices), Baymard public, Google `HEART`.
- **`[N4]` Convention d'ingénierie / architecture** : CWV p75 (`web.dev`), RFC 9110/9457, Unicode CLDR, batching `rAF`, `AbortController`, builds reproductibles.
- **`[N5]` Choix motivé de la suite** : par ex. nos 8 principes internes inspirés d'Apple HIG (`EXC-01`) ou l'absence volontaire de dépendance dans notre catalogue.
- **`[N6]` Hypothèse à vérifier** : simulation LLM, persona fictif ou ordre de grandeur non encore mesuré sur le terrain.

---

## 3. Utilisation directe avec NotebookLM / RAG (`#228`)

Les 6 cahiers `01`–`06` + [l'audit des 14 dépôts](../audit/2026-12-14-audit-14-repos-motion-ui.md) + [le registre central 00B](../../skills/ux-ui-design/references/00B-registre-central-regles.md) forment **8 sources propres, dédupliquées et prêtes à importer** dans NotebookLM (sans importer les 4 copies synchronisées de `00B` ni les préambules répétés) :

1. **Importer ces 8 fichiers Markdown** dans un carnet NotebookLM dédié.
2. **Poser comme consigne système du carnet** : *« Cite toujours l'identifiant exact de règle (`[ACC-04]`, `[ENG-02]`…) et son niveau `[N1]`–`[N6]` ; distingue obligation légale, étude scientifique limitée et décision interne ; réponds "non couvert dans les sources" hors périmètre. »*
3. **Recette** : tester 5 requêtes réelles (ex. *« WCAG 1.4.12 oblige-t-il `line-height: 1.5` par défaut ? »* → doit répondre **Non**, elle vérifie que l'interface résiste quand l'utilisateur l'impose `[ACC-04][N1]`).
