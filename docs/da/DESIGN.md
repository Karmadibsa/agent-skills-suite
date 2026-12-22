> 21 décembre 2026 · **Non validé** par le propriétaire : ce n'est pas la charte du projet. Voir [HANDOFF](../HANDOFF.md) § 3.

# DESIGN.md — Direction « Galerie d'Épreuve · Édition Startup » (Porte 4)

Document de spécification persistant du système de design retenu pour la refonte de `website/` à l'issue de la Porte 3 (`docs/da/planches.html`).
Lisible par un humain comme par un assistant IA avant toute écriture d'écran (Porte 5 et Porte 6).

---

## 1. Identité retenue & intention

- **Nom de la direction :** **Galerie d'Épreuve — Édition Startup**
- **Mode de surface :** `persuader` sur l'accueil (`/`), `exposer` / `opérer` sur `/composants/`, `lire` sur `/connaissances/` et `/mentions-legales.html`.
- **Logotype (`docs/da/logo/logo-c-instrument.svg`) :** viseur architectural ouvert aux 4 coins à 90° (`currentColor`) avec index diagonal calibré en accent signal (`--gal-accent`), accompagné du mot-symbole `agent-skills/suite`.
- **Signature visuelle :** mur d'atelier sombre obsidienne éclairé par un faisceau zénithal chaud (`--gal-beam`) et une trame millimétrée fondue en halo — mettant en scène une ouverture centrée monumentale et une grande scène d'exposition surélevée (`--gal-surface` / `--gal-bg`) qui porte les vrais objets manipulables (comparateur avant/après, banc live des 73 composants, code copiable).
- **Ton de voix :** franc, outillé, précis ; zéro slogan générique, zéro violet/cyan néon (`S4`), zéro titre en dégradé (`S5`), zéro boîte de résumé textuelle (`S29`).

---

## 2. Architecture chromatique (Hex, OKLCH & WCAG 2.2 AA)

| Jeton (`tokens.css`) | Rôle | Clair / Mur sombre | OKLCH approx. | Contraste cible |
| --- | --- | --- | --- | --- |
| `--gal-wall` | Mur d'ouverture & pied de page | `#080D10` | `oklch(0.15 0.01 220)` | Socle sombre |
| `--gal-wall-panel` | Terminal launchpad, boutons muraux | `#111B21` | `oklch(0.21 0.02 220)` | `>= 11:1` avec `--gal-wall-ink` |
| `--gal-wall-ink` | Texte principal sur mur sombre | `#F7F5F0` | `oklch(0.97 0.01 90)` | `> 17:1` sur `--gal-wall` |
| `--gal-wall-muted` | Sous-titres & liens sur mur sombre | `#B9C5CC` | `oklch(0.81 0.015 220)` | `~9.8:1` sur `--gal-wall` `[ACC-01]` |
| `--gal-bg` | Plateau de scène d'exposition | `#F5F3EE` (sombre `#0D1418`) | `oklch(0.96 0.008 85)` | `~16:1` avec `--gal-ink` |
| `--gal-surface` | Cartes, panneau de démo, dialogue | `#FFFFFF` (sombre `#131C22`) | `oklch(1.00 0 0)` | Surface nette |
| `--gal-mat` | Passe-partout des démos en direct | `#EBE8E0` (sombre `#1A252C`) | `oklch(0.93 0.01 85)` | Séparation par luminance |
| `--gal-ink` / `--gal-ink-2` | Encre principale & secondaire (plateau) | `#11161A` / `#46525A` | `oklch(0.19 0.01 230)` / `oklch(0.43 0.02 230)` | `17.4:1` et `7.4:1` `[ACC-01]` |
| `--gal-accent` | Action principale & signal critique | `#C82323` | `oklch(0.52 0.20 27)` | `5.4:1` avec `#FFFFFF` `[ACC-01]` |
| `--gal-brass` | Repère éditorial & prompt sur mur sombre | `#EAB86B` | `oklch(0.80 0.12 75)` | `10.5:1` sur `--gal-wall` |
| `--gal-ok` | Statut vérifié / `Exécuté` | `#1E824C` | `oklch(0.53 0.14 152)` | `4.8:1` sur blanc |

---

## 3. Typographie assumée (`Fraunces` × `JetBrains Mono` × `Atkinson Hyperlegible`)

Polices auto-hébergées (`SIL OFL 1.1`, 0 requête réseau externe) — **triptyque éditorial + code retenu** :
- **Titre d'affichage (`--gal-font-display`) : `Fraunces` variable** (`600` sculpturale) pour l'impact éditorial des grandes phrases.
- **Typographie code & instrumentation (`--gal-font-mono`) : `JetBrains Mono`** — assumée dans les titres (`[penser]`, `[01]`–`[04]`), les repères de télémétrie en `tabular-nums`, les commandes, les diffs HTML/CSS en direct et les niveaux `[N1–N6]` pour affirmer la double identité *design + ingénierie*.
- **Corps de texte (`--gal-font-ui`) : `Atkinson Hyperlegible`** (`16 px` base, interligne `1.55`, colonnes de lecture `<= 66ch` `[LAY-02]`).

---

## 4. Matière, lumière et élévation (`S18`, `K3`)

- **Source lumineuse unique :** éclairage zénithal depuis le haut de l'écran (`--gal-beam` + arête supérieure brillante `inset 0 1px 0`).
- **Grain tactile :** calque SVG `feTurbulence` à `3.2 %` d'opacité (`pointer-events: none`) qui enlève la froideur plastique des aplats numériques.
- **Zéro conflit `border` + grande ombre (`K3`) :** les arêtes de `1 px` sont intégrées dans les variables `--gal-shadow-*` via `inset 0 0 0 1px ...` plutôt qu'en cumulant `border` et `box-shadow`.
- **1 niveau de carte maximum (`S18`) :** pas de carte imbriquée dans une carte ; la hiérarchie passe par le contraste mur sombre vs plateau clair et des filets fins de `1 px`.

---

## 5. Grammaire de l'ouverture & des 4 pages

1. **Accueil (`accueil.html`) :** ouverture plein écran `100dvh` centrée sur la phrase monumentale (`Fraunces` + `[penser]` nu en `JetBrains Mono` laiton sans boîte de fond), proposant dès le haut les **2 actions immédiates** (`npx skills add …` + `Copier le prompt auto`) suivies du repère de défilement ; puis le **TL;DR « En 4 secondes »** en défilement horizontal épinglé (`pinned-horizontal-scroll`) ; puis le plateau clair plein cadre comparant **Avant / Après** avec **4 repères visuels directs sur les défauts** (zéro bloc code minimisé ni colonne explicative bavarde), le banc live des **73** composants au thème exact du site, les **4** pôles `spotlight-card` et le prompt one-shot complet.
2. **Composants (`composants.html`) :** ouverture centrée sombre avec compteur animé `00 → 73`, recherche, filtres par famille et tri ; plateau clair exposant **de vrais composants live** (`<iframe>` autonomes déjà rethémés au design du site, sans captures `.jpg` ni sélecteur de pastilles de couleur) ouvrant un `<dialog closedby="any">` plein format.
3. **Connaissances (`connaissances.html`) :** **Manuel vivant continu et vulgarisé** (sommaire collant à gauche + colonne de lecture `<= 66ch` à droite `[LAY-02]`), mêlant cognition, sémiotique, direction artistique, dataviz, solidité logicielle et méthode de preuve avec de vrais composants interactifs embarqués dans le fil du texte.
4. **Mentions légales (`mentions-legales.html`) :** même coquille sombre + plateau éditorial lisible sans cookies ni traceurs.
5. **Piste ultérieure (hors lot actuel) :** page dédiée `/avant-apres/` comparant de vrais écrans produits sur les mêmes prompts sans la suite vs avec la suite.

## 5b. Système de mouvement (`ux-motion-design` · niveau spectaculaire)

- **Ouverture startup ample sans bouton « Passer » (`~1 900 ms`, `1` fois par session) :** tracé SVG du viseur + révélation `agent-skills/suite` + compteur progressif `00 → 24 SKILLS · 73 DÉMOS` + barre GPU (`scaleX`) + pause de lecture `ATELIER CALIBRÉ · PRÊT.`, suivis d'une levée de rideau (`translateY(-100%)`, `--gal-dur-curtain`) et de la révélation cinétique du titre. Toujours interruptible silencieusement à la touche `Escape` ou au clic, désactivée sous `prefers-reduced-motion: reduce`, et rejouable depuis `⌘K` ou le pied de page.
- **TL;DR en défilement horizontal épinglé (`pinned-horizontal-scroll`) :** sur desktop (`> 960 px`), piste horizontale animée en `translate3d` avec jauge d'avancement et lecture étape par étape (`01 / 04 → 04 / 04`), repliée en carrousel natif `scroll-snap` sur mobile et sous `prefers-reduced-motion`.
- **Transformation Avant/Après plein cadre pilotée par le défilement (`min-height: 255vh`) :** courbe à 3 zones (maintien `0 % → 24 %` sur *Sans suite* annoté de 4 repères visuels directs, balayage optique fluide `24 % → 76 %`, maintien `76 % → 100 %` sur *Avec suite*) avec 3 boutons d'étape accessibles au clavier.
- **Vie d'interface & composants maison intégrés :** respiration subtile du faisceau zénithal, compteurs animés `number-ticker` (`24`, `73`), révélations GPU `[data-reveal]` à l'entrée dans l'écran, micro-pull tactile `magnetic-button` sur les CTA principaux, barre `reading-progress`, palette `⌘K` et `spotlight-card` — strictement bornés aux propriétés GPU et coupés sous `prefers-reduced-motion: reduce`.

---

## 6. Correspondance vers `website/composants/tokens.css` (Porte 6 · Lot 1 livré)

`website/assets/fonts/jetbrains-mono-latin.woff2` (avec `OFL-jetbrains-mono.txt`), `website/composants/tokens.css` et `website/composants/demo.css` ont été alignés sur les jetons Galerie Startup au Lot 1 : les `73` démos autonomes consomment désormais directement `--ui-bg`, `--ui-surface`, `--ui-text`, `--ui-muted`, `--ui-accent`, `--ui-shadow-1..3` et le triptyque typographique auto-hébergé.
