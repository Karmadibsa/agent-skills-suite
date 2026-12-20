# Inventaire des répétitions entre projets

Date : 2026-12-19. Lecture seule : aucun projet modifié.

## Limites de cet inventaire (à lire d'abord)

- Le shell de l'appareil était indisponible. Méthode : listage des dossiers + lecture d'environ 35 fichiers copiés (netlify.toml, workflows CI, package.json, pages légales).
- **Lu en détail** : LunAndRun, Faim Maison, Ludéa, Jalyno, StudyHub, Portfolio (Next), Porfoltio Pro (Astro), MariageWM/site, Banko et Bunbu (CI seulement), Agent Skills Suite (CI, Netlify, skills).
- **Seulement listés, pas lus** : Epitech\*, Jeux\*, Perso\EVG, album, stream, et les autres projets d'Outils (Cubeed, Memora, Mixbrary, Nodus, OptiTrain, PLS, Pile ou Faille, VYLYN, AM Flow hors netlify.toml). Ce sont surtout des applis de bureau (Tauri, Python, Rust), hors sujet « sites ».
- Footer et navigation : repérés par fichier, **pas comparés ligne à ligne**. À faire dans une seconde passe.
- Les écarts cités viennent des fichiers lus. Rien n'a été exécuté.

## Projets de sites repérés

| Projet | Techno | Netlify | CI GitHub | Légal |
|---|---|---|---|---|
| Perso\LunAndRun | JS sans framework, Functions | oui (8,5 Ko) | quality.yml, sync-admin, admin-suit-main | mentions + confidentialité (HTML) |
| Perso\MariageWM\site | JS + Functions | oui | non vu | 1 page « mentions et vie privée » |
| Portfolio\Portfolio | Next 15 export | oui | non vu | legal, privacy, cgv (TSX + Markdown) |
| Portfolio\Porfoltio Pro | Astro | non | non | composant Mentions.astro |
| Outils\Faim Maison | Vite/React + Functions | oui | ci.yml | non repéré |
| Outils\Ludéa | Preact + Functions | oui | checks.yml | non repéré |
| Outils\Jalyno | Vite + Supabase | oui | non vu | non repéré |
| Outils\StudyHub | Angular | oui | ci.yml | non repéré |
| Outils\Vot Avis, WishSanta, AM Flow | divers | oui (minimal) | non | non repéré |
| Outils\Agent Skills Suite (website) | statique | oui | check-skills.yml | n/a |

## Répétitions classées par gain de temps

### 1. Mentions légales et confidentialité (gain : fort)

- **Où** : LunAndRun (`mentions-legales.html` 16 Ko, `confidentialite.html` 27 Ko), MariageWM (une page 3,5 Ko), Portfolio (`/legal`, `/privacy`, `/cgv` lus depuis `content/legal/*.md`), Porfoltio Pro (`Mentions.astro`).
- **Ce qui se répète** : bloc éditeur/directeur de publication « à titre personnel, non commercial », bloc hébergeur Netlify (même adresse San Francisco), contact, cookies, durée de conservation, droits RGPD, date de mise à jour.
- **Écarts** :
  - 4 mises en forme différentes (HTML statique, HTML d'une page, TSX + Markdown, composant Astro paramétré).
  - Seul Porfoltio Pro est déjà paramétré (`name`, `mailto`, `email` en props) et note son inventaire (aucun cookie, aucun formulaire).
  - Seul Portfolio sépare le contenu (Markdown) du gabarit.
  - Dates : 26 oct. 2026 (Mariage), 10 déc. 2026 (Pro). Pas de date visible côté Portfolio.
  - Mariage mélange mentions et vie privée sur une page. LunAndRun les sépare.
  - Rien ne garantit que la liste des traitements décrits (formulaire, notifications, photos) colle au code.
- **Couvert par la Suite** : le skill `legal-compliance` donne le cadre, 6 fiches de référence (mentions, RGPD/cookies, CGU/CGV, mise en œuvre, droit à l'image) et exige des champs `[À COMPLÉTER]`. **Pas de gabarit réutilisable** : aucun fichier modèle, aucun paramétrage.
- **Reste à faire** : gabarit unique à variables (éditeur, hébergeur, contact, traitements cochés selon un profil), une sortie par techno (HTML, Markdown, Astro).

### 2. Configuration Netlify et en-têtes de sécurité (gain : fort)

- **Où** : 10 `netlify.toml` lus.
- **Ce qui se répète** : `[build] command = "npm run build"`, `publish`, `functions = "netlify/functions"`, redirection SPA `/* → /index.html 200`, bloc `[[headers]]` de sécurité, `Cache-Control` de `sw.js`.
- **Écarts** :
  - Jeu d'en-têtes présent dans LunAndRun, Faim Maison, Jalyno, Ludéa, StudyHub. **Absent** de Portfolio, AM Flow, Vot Avis, WishSanta. Suite : jeu partiel, sans CSP (noté dans le fichier, AUD-06).
  - `X-Frame-Options` : DENY partout sauf Suite (SAMEORIGIN).
  - `Referrer-Policy` : 3 valeurs (`no-referrer`, `same-origin`, `strict-origin-when-cross-origin`).
  - `Permissions-Policy` : 3 listes différentes.
  - `Strict-Transport-Security` : seulement LunAndRun et StudyHub.
  - CSP : 5 variantes. `style-src 'unsafe-inline'` dans Faim Maison, Jalyno, StudyHub. Strict dans LunAndRun et Ludéa.
  - `NODE_VERSION` : 22 (LunAndRun, Jalyno, StudyHub), 20 (Portfolio), non fixée ailleurs.
  - LunAndRun : ~35 redirections `/api/x → /.netlify/functions/x`, dont beaucoup de bascules d'essai V2. Redirections écrites une par une.
- **Couvert par la Suite** : `release-deployment` (builds reproductibles, config, rollback). Pas de jeu d'en-têtes de référence.
- **Reste à faire** : un `netlify.base.toml` documenté (en-têtes, versions Node, SPA, cache sw.js) avec 2 niveaux de CSP (strict / avec styles inline), à copier puis ajuster.

### 3. Tests : scripts et commande unique (gain : fort)

- **Où** : `package.json` de 7 projets.
- **Ce qui se répète** : un `npm test`, un `check`, un `verify`, un `build`, souvent des `test:e2e`, des lanceurs `.bat`.
- **Écarts** :
  - Runners : `node --test` (Jalyno, Ludéa), Vitest + Playwright (Faim Maison, Portfolio), scripts maison (MariageWM : `node test-*.mjs`, `.cjs`), aucun (Porfoltio Pro : `astro check` seulement).
  - LunAndRun : **185 scripts npm** et ~170 fichiers `scripts/test-*.mjs`. Le point d'entrée utile est `npm run verify`.
  - `verify` existe dans LunAndRun et Faim Maison, pas ailleurs. Nom absent de Jalyno (`verify:local`) et Ludéa (`pilot:verify`).
  - Accessibilité : `check:a11y` (LunAndRun, script maison de 3 Ko), `test:a11y` (Portfolio, Playwright). Aucune des deux ne s'appuie sur axe, à vérifier.
  - Launchers Windows : `LANCER-*.bat`, `TESTER-*.bat`, `01-maj-tests.bat`… nommés différemment dans Jalyno, Ludéa, Faim Maison, LunAndRun, StudyHub, Vot Avis, Pile ou Faille, VYLYN.
- **Couvert par la Suite** : `qa-perf-observability` (pyramide, E2E accessibles, performance, observabilité). Scripts du dépôt Suite (`check_*.py`, `smoke_site.mjs`) servent à la Suite elle-même, pas aux sites.
- **Reste à faire** : convention unique `npm run verify` (contenu minimal imposé : lint/types, tests unitaires, build, a11y, liens), et un `verify.bat` générique appelé par chaque projet.

### 4. CI GitHub Actions (gain : moyen à fort)

- **Où** : LunAndRun, Faim Maison, Ludéa, StudyHub, Banko, Bunbu, Agent Skills Suite.
- **Ce qui se répète** : `actions/checkout@v4`, `setup-node@v4` (Node 22, `cache: npm`), `npm ci`, `concurrency … cancel-in-progress`, `permissions: contents: read`, job E2E Playwright avec Chromium et envoi du rapport en cas d'échec.
- **Écarts** :
  - Branches : `main`/`dev` (LunAndRun, Faim Maison), `main` seul (Ludéa), `master` (Banko).
  - Faim Maison et LunAndRun : deux jobs (verify + e2e). Ludéa : un seul job court (timeout 10 min), étapes minimales.
  - LunAndRun : audit des dépendances de production (`audit:prod`). Absent ailleurs.
  - Rapport Playwright : rétention 7 j (Faim Maison) contre 3 j (LunAndRun). LunAndRun note un quota de stockage atteint et met `continue-on-error`.
  - Banko : runner Windows, 11 étapes de tests nommées une par une, Rust. Pas de factorisation.
  - Pas de workflow réutilisable (`workflow_call`) vu.
- **Couvert par la Suite** : `release-deployment` mentionne CI. Aucun modèle de workflow livré.
- **Reste à faire** : un workflow modèle (verify → e2e seulement si changement du front) et un `workflow_call` partagé. Rappel de la consigne : CI limitée à l'utile, tests d'abord en local.

### 5. Footer, navigation, structure de pages (gain : moyen, à confirmer)

- **Où** : LunAndRun injecte en-tête, menu et pied depuis `public/components/layout.js` (13 Ko) et `site.js`. Portfolio : `app/layout.tsx`, page `tree`. Porfoltio Pro : composants Astro. MariageWM : HTML copié dans chaque page.
- **Observations** : LunAndRun a un menu « Plus ▾ » + lien d'évitement « Aller au contenu ». Portfolio utilise `id="main-content"` et `aria-label` sur la nav. Porfoltio Pro utilise `id="contenu"` et `aria-labelledby` par section. **Trois identifiants différents pour la cible du lien d'évitement** (à confirmer au code).
- **Couvert** : `ux-forms-navigation` (fiches navigation, guide de choix), `ux-component-library`, et le socle de l'atelier (`Open Claude\socle` : `.ui-skip-link`, `.ui-button`, `.ui-modal`, nomenclature `ui-*`). Le socle n'a ni navigation, ni hero, ni footer (catalogue encore à construire, c'est le chantier design).
- **Reste à faire** : seconde passe pour comparer les footers et menus réels, avant de fixer le catalogue.

### 6. Accessibilité (gain : moyen)

- **Où** : `check-accessibility.mjs` (LunAndRun), `test:a11y` (Portfolio), `Pile ou Faille` (laboratoire d'audit, 8 `.bat` d'audit).
- **Écarts** : trois approches, aucune commune. Pas de déclaration d'accessibilité repérée dans les pages légales lues.
- **Couvert** : `ux-fundamentals-audit`, `ux-forms-navigation`, socle (focus, clavier, libellés). Checklist 03 du projet.
- **Reste à faire** : une vérification a11y standard dans `verify` (même outil partout), plus une page « accessibilité » dans le gabarit légal.

### 7. Nomenclature et documents de projet (gain : moyen)

- **Où** : `CLAUDE.md`, `AGENTS.md`, `README.md`, `CHANGELOG.md` dans presque tous les projets (LunAndRun, Porfoltio Pro, StudyHub, Bunbu, AM Flow, Banko, Mixbrary…).
- **Écarts** : `AGENTS.md` identique à `CLAUDE.md` dans AM Flow (13 073 octets chacun). Tailles de 0,8 Ko à 25 Ko (AGENTS.md Jalyno). Dossiers de plans/passation différents (`docs/PASSATION-SUITE.md`, `plans/`, `BRIEF_CLAUDE_REFONTE.md`, `LISEZ-MOI`, `HANDOFF`). Nom de branche principale : `main`, `master`, `v2/suite`, `admin`.
- **Couvert** : `.agents/profile.md` (LunAndRun l'a), `docs/HANDOFF.md` prévu par le préambule des skills, skill `project-discovery-validation`.
- **Reste à faire** : un `CLAUDE.md` court de base + un `.agents/profile.md` modèle. Éviter la copie CLAUDE.md = AGENTS.md (pointer l'un vers l'autre).

### 8. Divers : à noter, gain faible

- **Garde-fous locaux** : Jalyno a `refusePersonalTests.mjs` en `pretest`. Utile à généraliser (aucun test sur données réelles). À étudier.
- **Fichiers sensibles** : des `.env` existent à côté de leurs `.env.example` (LunAndRun, Faim Maison, Jalyno, Ludéa, Vot Avis). Pas lus, jamais copiés.
- **Journaux de test à la racine** : Ludéa a ~20 `*.log` dans le dépôt (`pr18-*.log`, `netlify-final.log` 227 Ko…). Ménage à proposer, pas fait.
- **Macros de lancement** : trois noms pour la même action (`LANCER-*.bat`, `lancer.bat`, `Jalyno.bat`).

## Synthèse : ordre conseillé

| Rang | Répétition | Gain | Déjà dans la Suite ? |
|---|---|---|---|
| 1 | Gabarits légaux paramétrés | fort | cadre oui, gabarit non |
| 2 | Base Netlify + en-têtes | fort | partiel |
| 3 | `verify` unique + lanceur | fort | méthode oui, outil non |
| 4 | Workflow CI modèle | moyen-fort | non |
| 5 | Navigation, footer, hero | moyen | socle oui, catalogue non |
| 6 | Vérification a11y commune | moyen | critères oui, outil non |
| 7 | CLAUDE.md / profile modèles | moyen | partiel |
| 8 | Garde-fous et ménage | faible | non |

## Questions ouvertes pour Axel

- Quels projets comptent comme « sites actifs » à traiter en premier (LunAndRun et Portfolio semblent en ligne ; les autres ?).
- Autoriser une seconde passe pour comparer footers, menus et accessibilité ligne à ligne, quand le shell de l'appareil refonctionne ?

---

# Partie 2 : stack des projets Netlify et fonctionnalités récurrentes

Date : 2026-12-19. Lecture seule. Sources : `package.json` (11 projets), `netlify.toml`, listes de fichiers, 5 fonctions d'authentification lues. Tailles de dépôt et versions déployées non vérifiées.

## 2.1 Stack par projet (11 projets avec netlify.toml)

| Projet | Front | Langage | Build | Back (Netlify) | Stockage | Node déclaré | Tests |
|---|---|---|---|---|---|---|---|
| LunAndRun | JS sans framework | JS (ESM) | script maison | Functions (~30) | Netlify Blobs | engines `>=22 <23` | node scripts + Playwright |
| MariageWM/site | JS sans framework | JS (ESM) | script maison | Functions (6) | Netlify Blobs | non | scripts maison |
| WishSanta | JS sans framework | JS | aucun (statique) | non | fichier JSON | non | non vu |
| Cubeed | JS sans framework | JS (ESM) | aucun | non | local | engines `>=20` | non vu |
| Agent Skills Suite (site) | statique | HTML/JS | aucun | non | n/a | non | scripts maison |
| Faim Maison | React 19 | JS | Vite 7 | Functions (4) | Netlify Blobs | 22 (CI) | Vitest + Playwright |
| Jalyno | React 19 | TypeScript | Vite 7 | Functions + serveur Node | Supabase | 22 (Netlify) | node:test |
| Vot Avis | React 19 | TypeScript | Vite 8 | Functions TS (17) | non repéré | non | non vu |
| Ludéa | Preact 10 | TS + JS | Vite 7 | Functions (~25) | Netlify Blobs | engines `>=22` | node:test + Vitest |
| StudyHub | Angular 21 | TypeScript | Angular CLI | non | non repéré | 22 (Netlify) | Jest + Playwright |
| Portfolio | Next 15 (export statique) | TypeScript | Next | non | non | 20 (Netlify) | Vitest + Playwright |
| AM Flow (web) | Next 14 | TypeScript | Next + plugin Netlify | routes Next | Supabase | non | Vitest |

Hors liste (pas de netlify.toml) : Porfoltio Pro (Astro 7, TypeScript, Playwright).

## 2.2 Une stack couvre-t-elle 80 % ?

**Non, pas par framework.** Décompte sur les 11 projets Netlify :

| Critère | Projets | Part |
|---|---|---|
| Gestionnaire npm (`package-lock.json` partout) | 11 / 11 | 100 % |
| JavaScript moderne en modules ESM | 9 / 11 (hors Angular et Next) | ~80 % |
| Node 22 déclaré ou utilisé | 6 / 11 (les autres : 20 ou non précisé) | ~55 % |
| Netlify Functions | 7 / 11 | ~65 % |
| Netlify Blobs pour les données | 4 / 11 | ~35 % |
| Vite (React ou Preact) | 4 / 11 | ~35 % |
| React (toutes variantes, Next compris) | 5 / 11 | ~45 % |
| JS sans framework | 5 / 11 | ~45 % |
| TypeScript | 7 / 11 | ~65 % |
| Playwright | 6 / 11 | ~55 % |

**Lecture :** le dénominateur commun à ~80 % est **npm + modules ESM + Node 22 + hébergement Netlify**. Dès qu'on ajoute le front, ça se disperse en deux familles à peu près égales : JS sans framework (sites simples) et React/Vite (applications). Angular (StudyHub) et Next (2 projets) sont isolés.

**Hypothèse de travail à valider avec Axel :**
- Socle de code commun : **Node 22, ESM, Netlify Functions, Netlify Blobs, Playwright**. Couvre l'essentiel des briques serveur.
- Deux gabarits de front : **JS sans framework** (sites vitrines et associatifs) et **Vite + React + TypeScript** (applications).
- Ne pas migrer Angular et Next existants, seulement ne plus en créer sans raison.

## 2.3 Fonctionnalités récurrentes

### PWA (installable, hors ligne)
- **Où** : LunAndRun (`sw.js` 8 Ko, `manifest.webmanifest`, `offline.js`), Faim Maison (`sw.js` 3,4 Ko, manifest, 3 icônes), Jalyno (`sw.js`, `offline.html`, manifest, `theme-init.js`), Cubeed (`service-worker.js`, manifest). Banko et autres applis de bureau : n/a.
- **Écarts** : 4 service workers écrits séparément, 4 noms (`sw.js`, `service-worker.js`), 3 stratégies de cache probables. LunAndRun a un test de version de cache (`test-pwa-cache-version.mjs`). Les 3 sites Netlify posent le même en-tête `Cache-Control: no-cache` sur `sw.js`. À vérifier : stratégies, mise à jour, page hors ligne.
- **Gain** : fort. Un module « PWA » (manifest, service worker avec versionnage, page hors ligne, enregistrement, test) à copier.
- **Dans la Suite** : pas de module de code PWA repéré.

### Accès bloqué par code unique
- **Où** : Faim Maison : `POST /api/auth/login { code }`, code comparé à une variable d'environnement (`OPTICAL_ACCESS_CODE`, comparaison à temps constant `compareSecret`), blocage après trop d'échecs (`ratelimit`, `MAX_ECHECS`), contrôle d'origine, aucun log du code. Ludéa : `/api/login` avec limitation Netlify (5 requêtes / 60 s par IP) et mot de passe haché (`setup:secret`). MariageWM : jeton `Bearer` unique pour l'administration (`timingSafeEqual`). LunAndRun : mot de passe partagé historique, en cours de remplacement par des comptes V2.
- **Écarts** : 4 mécanismes différents pour le même besoin. Faim Maison est le plus complet. Les noms de variables `OPTICAL_*` dans Faim Maison indiquent un **copier-coller depuis un autre projet** (Optical Center), sans renommage.
- **Gain** : fort. Module « portail à code » (login, limite d'essais, session, cookie, tests).

### Refresh token / session glissante
- **Où** : Faim Maison : pas de refresh token au sens strict. Un cookie signé HttpOnly de 30 jours, **renouvelé à chaque ouverture** si le jeton a plus d'un jour (`/api/auth/session`, `sessionARenouveler`). Jalyno, AM Flow : authentification déléguée à Supabase (refresh token géré par la bibliothèque). LunAndRun V2 : comptes avec sessions, TOTP, invitation, réinitialisation de mot de passe, jeton CSRF.
- **Écarts** : aucun projet n'a un refresh token « maison » à rotation. Décision de conception à prendre : session glissante signée (simple, sans base) ou refresh token avec rotation (plus lourd, demande un stockage).
- **Gain** : moyen à fort, avec une décision d'Axel sur le niveau de sécurité voulu.

### Autres récurrences croisées
| Fonctionnalité | Où | Gain |
|---|---|---|
| Stockage Netlify Blobs + garde « stockage indisponible » + sauvegarde | LunAndRun, Faim Maison, Ludéa, MariageWM | fort |
| Limitation d'essais / rate limit | Faim Maison (maison), Ludéa (Netlify), LunAndRun (auth V2) | moyen |
| Contrôle d'origine / CSRF sur les POST | Faim Maison, LunAndRun, Ludéa | moyen |
| Notifications push | LunAndRun (`push.mjs`, `notify-scheduled.mjs`) | moyen, à confirmer ailleurs |
| Formulaire de contact / retours « Bug ou idée ? » | LunAndRun (`feedback`, `contact`), MariageWM (RSVP) | moyen |
| Sauvegarde / export / restauration des données | LunAndRun, Faim Maison (`backup:blobs`), MariageWM (`rsvp-export`) | moyen |
| Nettoyage programmé des données périmées | Ludéa (`cleanup-expired`), Vot Avis (`cleanup-expired`) | faible |
| Thème clair/sombre sans flash (`theme-init`, `theme-boot`) | Jalyno, LunAndRun | moyen |
| Sitemap, robots, balises de partage | LunAndRun (fonctions), Portfolio | moyen |
| Import des données de prod vers le local pour tester | LunAndRun, Faim Maison | moyen, utile pour le « tests locaux d'abord » |
| Garde-fous : jamais de test sur données réelles | Jalyno (`refusePersonalTests`) | moyen |
| Lanceurs Windows `.bat` | presque tous | faible, à normaliser |

## 2.4 Réponse à la demande « code déjà développé pour que l'IA le récupère »

Candidats prêts à extraire, par ordre de maturité observée (Faim Maison et LunAndRun comme sources les plus propres, à relire avant d'en faire une brique) :
1. Portail à code + session glissante (Faim Maison).
2. Couche Blobs + sauvegarde (LunAndRun, Faim Maison).
3. PWA : manifest + service worker + hors ligne (LunAndRun ou Jalyno, à comparer).
4. Rate limit + contrôle d'origine (Faim Maison).
5. Thème sans flash (LunAndRun `theme-boot`).

Forme proposée (à discuter) : un dossier `briques/` avec, par brique : le code, un README « principe et quand l'utiliser », ses tests, ses variables d'environnement, et une ligne dans un index que l'IA lit avant de redévelopper. Ce n'est pas encore fait : lecture seule.

## 2.5 Limites de la partie 2

- Versions réelles de Node sur Netlify non lues (réglages du tableau de bord non accessibles). Déclarations seulement.
- Pour 4 projets, la stack vient du `package.json` et de la liste des fichiers, pas du code.
- Les parts en pourcentage portent sur 11 projets : ce sont des ordres de grandeur.
- `Epitech`, `Jeux` et les autres applis d'Outils n'ont pas de netlify.toml vu, donc hors décompte.
