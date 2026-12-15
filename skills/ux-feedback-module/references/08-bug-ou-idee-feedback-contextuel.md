# Spécification Technique & Fonctionnelle : Système de Retour Utilisateur Contextuel (« Bug ou idée ? »)

### Avertissement d'activation & Domaines sensibles (`PRIV-FEEDBACK`)

Module optionnel (`contextual-feedback`) : désactivé **par défaut** sur les applications traitant des données médicales, bancaires/financières, de mineurs ou à **sensibilité inconnue (`à confirmer`)**, tant qu'une revue appropriée et une configuration explicite par environnement (prototype/recette vs production) n'ont pas été validées. Aucune télémétrie permanente silencieuse.

## 1. Validation Scientifique & Principes d'Ingénierie

### 1.1 Situated / In-Context Feedback (Études HCI & NN/g)

Les recherches en Human-Computer Interaction (HCI) et les travaux du Nielsen Norman Group (NN/g) démontrent que le signalement visuel contextuel (in-context feedback) réduit la friction cognitive et l'ambiguïté sémantique (« le deuxième bouton bleu sous le menu de gauche »).

En mode standard minimal, la sélection directe d'un composant relie l'intention du testeur à un **identifiant de composant sûr** (`data-component`, `data-testid` ou ID structurel vérifié), une **route générique** (sans query string ni identifiant de dossier), une **version** et un **viewport** — sans extraire de HTML brut ni écouter en continu les clics ou saisies de l'utilisateur.

### 1.2 Privacy-by-Design, Allowlist Structurée & Minimisation (RGPD Art. 5 & OWASP)

Le module applique un principe d'étanchéité stricte dès la source (RGPD Art. 5, minimisation ; `[N1]` / OWASP) :

- **Allowlist structurée avant buffer, stockage, rendu et export** : ne jamais collecter un objet brut puis tenter de le nettoyer tardivement. Seuls des champs explicitement autorisés (ID de composant sûr, type/balise/rôle ARIA, géométrie, route normalisée, version, viewport) entrent en mémoire.
- **Éviter l'extraction HTML et le texte métier par défaut** : les attributs `id`, `class`, `aria-*`, `placeholder`, `data-*` et le texte visible peuvent eux-mêmes contenir des données métier ou personnelles. N'inclure ni `outerHTML`, ni valeurs d'attributs non validées, ni contenus saisis (`input`, `textarea`, `select`).
- **Limites des expressions régulières** : ne jamais qualifier les données filtrées par regex de « réellement anonymes au sens du RGPD » sans preuve d'architecture. Les regex viennent uniquement en défense en profondeur après allowlist structurée.
- **Aucun suivi permanent ni capture de clics généraux** : aucun keylogging, aucun suivi intersessions, aucun header/cookie/corps HTTP/query string ni trace brute arbitraire. Les diagnostics techniques facultatifs (erreurs normalisées, échecs HTTP par route générique/statut/durée arrondie) font l'objet d'un **opt-in explicite** avant collecte.

### 1.3 Architecture Modale Native (<dialog> Top Layer)

Les interfaces modernes exploitent les modales natives HTML5 <dialog>. Ces éléments sont projetés par le moteur du navigateur dans la Top Layer (couche supérieure du viewport), un contexte de rendu indépendant qui passe outre la hiérarchie standard d'empilement CSS et ignore tout z-index (même z-index: 999999).

Pour maintenir l'accessibilité du système de retour en toute circonstance :

- Le module s'injecte dynamiquement à la racine du document (<body>) en état normal.

- Un observateur de mutation (MutationObserver) détecte l'ouverture de tout composant dialog[open].

- Le composant d'overlay du système de retour s'auto-déplace à l'intérieur du <dialog> actif pour être promu dans la même Top Layer, garantissant une visibilité et une interactivité totales sans casser le focus-trap de la modale hôte.

## 2. Spécification Technique et Fonctionnelle

### 2.1 Machine à États

Le cycle de vie du module repose sur une machine à états déterministe à 5 états principaux :

```
[ REPOS ] ──(Clic "Bug ou idée ?")──> [ SÉLECTION ] ──(Clic élément)──> [ FORMULAIRE ]
    ▲                                       │                                │
    │                                 (Touche Échap)                         │
    │                                       │                                ▼
[ CONFIRMATION ] <──(Envoi réussi)── [ VÉRIFICATION ] <──(Clic Continuer) ───┘
```

- REPOS : Le module est passif. Seuls les points d'entrée de la barre supérieure sont interactifs.

- SÉLECTION : Le mode capture d'élément est actif. Le survol met en surbrillance les éléments du DOM. Les événements de l'application sont interceptés.

- FORMULAIRE : L'élément est sélectionné. Le panneau d'édition s'ouvre (ancré en bas à droite sur desktop, Bottom Sheet sur mobile). L'élément cible reste mis en évidence.

- VÉRIFICATION : L'utilisateur révise l'aperçu exact (récit, cible minimale, diagnostics éventuels avec avertissement si motif sensible détecté, captures éventuelles) et peut **retirer individuellement** diagnostics ou images avant copie, export ou envoi.

- CONFIRMATION : Message de succès avec action de copie rapide du rapport au format Markdown. Aucun envoi implicite ; purge possible à tout moment.

Cas alternatif : Si l'utilisateur clique sur « Signaler sans élément » depuis le bandeau d'instruction de l'état SÉLECTION, le système bascule directement à l'état FORMULAIRE avec target: null.

### 2.2 Points d'Entrée & Injection Dynamique

- Barre supérieure : Deux déclencheurs sont positionnés de manière permanente dans la barre d'outils de l'application :

- Bouton principal : « Bug ou idée ? » (déclenche le mode SÉLECTION).

- Bouton secondaire : « Mes retours » accompagné d'un badge indiquant le nombre de retours enregistrés dans la session/stockage local.

- Gestion du Top Layer (MutationObserver) :

```
const dialogObserver = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.type === 'attributes' && mutation.attributeName === 'open') {
      const targetDialog = mutation.target;
      if (targetDialog.matches('dialog[open]')) {
        targetDialog.appendChild(getFeedbackOverlayContainer());
      } else if (!document.querySelector('dialog[open]')) {
        document.body.appendChild(getFeedbackOverlayContainer());
      }
    }
  }
});
dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
```

### 2.3 Sélection d'Élément & Interception d'Événements

- Rendu Visuel :

- Modificateur de curseur global : cursor: crosshair !important.

- Bandeau d'instruction fixe en haut de l'écran avec bouton d'annulation (Échap) et bouton « Signaler sans sélectionner d'élément ».

- Rectangle de surbrillance : <div id="feedback-inspect-overlay"> positionné en position: fixed; pointer-events: none; z-index: 2147483647; outline: 2px solid #2563EB; background: rgba(37, 99, 235, 0.1); transition: all 50ms ease-out;.

- Infobulle liée au rectangle affichant le fil d'Ariane sémantique en temps réel : Écran › Section → Type « Libellé ».

- Interception des événements (Capture Phase) :
Pour empêcher toute exécution d'action métier lors de la sélection (ex: clic sur "Supprimer le compte" pour désigner ce bouton), des écouteurs sont enregistrés en phase de capture avec blocage strict :

- Événements interceptés : pointerover, pointerdown, mousedown, mouseup, click, dblclick, contextmenu, auxclick, submit, focusin, keydown (uniquement pendant le mode inspection actif ; la navigation clavier globale de l'application hôte reste intacte en dehors de la sélection).

- Traitement systématique : event.preventDefault(), event.stopImmediatePropagation().

- Navigation Clavier & Tactile :

- Navigation au clavier via Tab / Shift+Tab pour faire défiler les éléments sélectionnables avec mise à jour du rectangle d'inspection. Validation par Entrée ou Espace. Annulation par Échap.

- Support tactile : Écouteur sur pointerdown et touchend pour sélectionner l'élément sous le point de contact (document.elementFromPoint).

- Suivi de positionment :

- Sélection Chirurgicale & Traversal DOM (Granularité fine) :

- Zoom structurel à la molette & Clavier : Ajustement dynamique du niveau de sélection sans déplacer le pointeur via la molette de la souris (Wheel) ou la combinaison de touches Alt + Flèche Haut (remonter vers le composant parent : bouton, ligne de tableau, carte) / Alt + Flèche Bas (descendre vers l'enfant exact : icône SVG, cellule, badge, libellé).

- Support du Shadow DOM & Portails flottants : Inspection en profondeur à travers les Web Components via shadowRoot.elementFromPoint et détection transparente des éléments positionnés dans des portails (tooltips, menus déroulants, popovers ouverts).

- Écouteurs sur window.addEventListener('scroll', updateOverlay, true) et window.addEventListener('resize', updateOverlay) pour recalculer instantanément le getBoundingClientRect() de la cible.

### 2.4 Formulaire de Saisie & Ergonomie

- Structure du composant : Panneau ancré en bas à droite sur bureau (largeur 400px), transformé en Bottom Sheet (glissant depuis le bas, hauteur max 85vh) sur mobile (@media (max-width: 640px)).

- Boutons de recentrage d'élément :

- Bouton « Élargir la zone » : Remonte d'un niveau dans le DOM (targetElement = targetElement.parentElement), met à jour l'overlay et le fil d'Ariane.

- Bouton « Changer d'élément » : Repasse temporairement en état SÉLECTION sans vider les champs déjà saisis dans le formulaire.

- Champs du formulaire :

- Type (Obligatoire) : Boutons radio stylisés ou Segments Toggle : [ 🐛 Bug ] ou [ 💡 Idée ].

- Titre (Facultatif) : Champ texte simple (max 90 caractères).

- Description (Obligatoire) : Zone de texte multi-lignes.

- Bloc dépliable « Préciser » (Optionnel) :

- Si Bug : Champ Étapes de reproduction + Champ Gravité (Bloquant, Majeur, Mineur, Suggéré).

- Si Idée : Champ Problème résolu / Valeur ajoutée.

- **Capture d'écran (Facultatif, interdite sur données sensibles / sensibilité inconnue)** :
  - Option 1 (décochée par défaut) : `[ ] Joindre une capture de la zone sélectionnée`.
  - Option 2 séparée (décochée par défaut, affichée pour besoin distinct uniquement) : `[ ] Inclure aussi la capture de l'écran complet`.
  - Avertissement obligatoire préalable : la surface partagée dans `getDisplayMedia()` dépend du navigateur, **rien n'est masqué automatiquement**, et l'autorisation navigateur ne constitue ni un masquage ni un consentement juridique universel.

- **Diagnostics techniques temporaires (Facultatif, opt-in explicite)** : case `[ ] Activer un diagnostic temporaire (erreurs normalisées et échecs HTTP par route générique, fenêtre courte 60 s)` — décochée par défaut, avec explication claire (finalité, types collectés, durée, destination locale/API, désactivation et purge immédiate).

- Sécurité de fermeture : Si l'utilisateur tente de fermer le formulaire (bouton croix ou touche Échap) alors que la description contient du texte, une confirmation est demandée : « Abandonner la saisie en cours ? ». Toute annulation ou fermeture purge immédiatement un diagnostic temporaire éventuellement activé.

### 2.5 Capture d'Écran Contrôlée via Web API (`getDisplayMedia`)

- **Déclenchement & portée** : aucune capture automatique. Sur projet autorisé (jamais sur données de santé, finance, mineurs ou sensibilité inconnue), la capture s'exécute uniquement après case explicitement cochée et validation utilisateur : **zone seule par défaut** (marge de 160 px autour du cible, bornée au viewport). La **vue écran complet** exige un accord séparé, une utilité distincte et une relecture manuelle dans l'écran Vérification.

- **Processus technique** :
  - Masquer temporairement le panneau de formulaire (`visibility: hidden`) tout en conservant le contour d'inspection autour de l'élément cible, attendre le rendu (`400 ms` / double `requestAnimationFrame`).
  - Appeler `navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' })` — sans promettre de masquage automatique par l'API.
  - Dessiner dans un `<canvas>` à l'échelle `video.videoWidth / window.innerWidth` uniquement la **zone** par défaut, et `full` uniquement si l'option séparée écran complet a été cochée.
  - **Libération stricte garantie** : dans `finally`, stopper immédiatement toutes les pistes (`stream?.getTracks().forEach(t => t.stop())`) même en cas d'erreur, d'annulation ou de timeout.

- **Iframes, `postMessage` et erreurs** :
  - Valider strictement `event.origin` contre une liste d'origines attendues et valider le schéma du payload (jamais d'exécution implicite) avant tout traitement `postMessage`.
  - Si `NotAllowedError` ou API bloquée (`SecurityError`), conserver le retour sans image et proposer un collage manuel explicite si autorisé.

### 2.6 Schéma du JSON Minimal (`PRIV-FEEDBACK`)

Limites DOM : pas de traversée des Shadow DOM fermés ni des iframes cross-origin. Exemple en mode standard minimal (sans HTML brut, sans query strings, sans clics globaux, avec `diagnostics: null` hors opt-in explicite) :

```json
{
  "id": "FBK-20261215-8F3A",
  "at": "2026-12-15T14:22:10.452Z",
  "kind": "bug",
  "title": "Le bouton de validation reste grisé après saisie",
  "body": "J'ai rempli tous les champs obligatoires mais l'action reste impossible.",
  "repro": "1. Ouvrir la modale\n2. Saisir le nom\n3. Observer le bouton",
  "severity": "majeur",
  "problem": null,
  "target": {
    "componentId": "SubmitOrderButton",
    "tag": "BUTTON",
    "role": "button",
    "rect": { "top": 450, "left": 620, "width": 140, "height": 40 },
    "crumbs": ["Commandes", "Modale commande", "Bouton (SubmitOrderButton)"]
  },
  "tech": {
    "route": "/commandes/:id",
    "version": "1.4.2",
    "viewport": "1440x900"
  },
  "diagnostics": null,
  "hasShot": false
}
```

Quand l'utilisateur a activé explicitement l'opt-in diagnostic et choisi de le conserver à l'étape Vérifier, `diagnostics` contient uniquement des objets normalisés bornés (max 5 entrées sur 60 s) :
- `errors`: `[{ "at": "...", "code": "TypeError", "summary": "Cannot read properties of undefined" }]` (sans pile brute complète contenant URL/jeton ni donnée métier) ;
- `networkFailures`: `[{ "at": "...", "method": "POST", "route": "/api/v1/orders/:id", "status": 422, "durationBucketMs": 150 }]` (durée arrondie à 10 ms, zéro query string, zéro header, zéro corps).

### 2.7 Allowlist Structurée, Protection du Récit & Sécurité Serveur

- **Allowlist à la source avant buffer/stockage** : seuls les champs du schéma §2.6 sont construits ; aucun champ brut (`input.value`, `textarea.value`, `select.value`, `document.cookie`, `Authorization`, `location.search`, `outerHTML` complet, classes/attributs arbitraires `aria-*`/`placeholder`/`data-*` potentiellement porteurs de données métier) n'est collecté.
- **Protection des commentaires libres sans réécriture silencieuse** : si un motif sensible probable (jeton type `Bearer`/`sk-`/`ghp_`, e-mail, chaîne > 4 chiffres) est détecté dans `title`, `body`, `repro` ou `problem`, **ne jamais modifier silencieusement le texte saisi** ; afficher un avertissement clair à l'écran `Vérifier` et proposer un bouton explicite « Masquer les motifs détectés » ou l'édition manuelle avant envoi/copie.
- **Échappement XSS & rendu sûr** : tout texte issu du stockage est injecté via `textContent` / `dataset` ou échappé (`&`, `<`, `>`, `"`) avant rendu Markdown ou aperçu.
- **Gouvernance, droits, isolation & rétention** :
  - Purge locale `localStorage` et `IndexedDB` sous 7 jours au plus, après export/envoi réussi, à l'annulation des diagnostics ou au **changement d'utilisateur**.
  - Côté API (Mode B) : authentification et contrôle d'accès par rôle/propriété, validation de schéma strict et taille (ex. max 5 Mo/image, rejet MIME invalide), ré-assainissement serveur avant persistance, jamais de stockage brut avant assainissement, droit à l'effacement et isolation stricte entre comptes/locataires.

### 2.8 Format de Restitution Textuel Minimal

```
### [BUG] Le bouton de validation reste grisé après saisie
**ID :** `FBK-20261215-8F3A` | **Date :** 15/12/2026 15:22:10
#### 1. Description
J'ai rempli tous les champs obligatoires mais l'action reste impossible.
#### 2. Étapes de reproduction & Gravité
- **Gravité :** Majeur
- **Étapes :**
  1. Ouvrir la modale
  2. Saisir le nom
  3. Observer le bouton
#### 3. Cible Sémantique (minimale)
- **Composant sûr :** `BUTTON` · `SubmitOrderButton` (`role="button"`)
- **Fil d'Ariane :** Commandes › Modale commande › Bouton (SubmitOrderButton)
- **Dimensions :** 140x40px (Top: 450px, Left: 620px)
#### 4. Contexte Minimal
- **Route :** `/commandes/:id` | **Version :** `1.4.2` | **Viewport :** `1440x900`
- **Diagnostics (opt-in) :** non activés (ou résumé normalisé sans query string ni trace brute)
```

### 2.9 Modes de Transmission & Stockage

#### Mode A : Stockage Local & Export ZIP (Sans Dépendance Serveur)

- Métadonnées minimisées dans `localStorage` (`app_feedback_items`) et captures PNG éventuelles dans `IndexedDB` (`FeedbackDB`).
- Interface « Mes retours » : aperçu exact avant copie/export, suppression unitaire, bouton « Nouvelle session » (purge immédiate `localStorage` + `IndexedDB`).
- Archive ZIP (`retours-[nom-projet]-AAAA-MM-JJ-HHhMM.zip`) : `retours.md`, `retours.json` (minimisés) et `images/` si l'utilisateur a choisi de joindre et conservé une capture.

#### Mode B : Transmission par API REST (Backend Intégré)

- Envoi explicite (`multipart/form-data` sur `POST /api/v1/feedback`), jamais automatique.
- Authentification session + protection CSRF (`X-CSRF-Token`) + vérification origine/CORS stricte.
- Rate-limiting applicatif (ex. 5 soumissions/min par utilisateur).
- Validation de schéma allowlist serveur, contrôle type MIME/dimensions/taille images (≤ 5 Mo), ré-assainissement avant stockage (aucun stockage brut préalable), isolation stricte entre utilisateurs et point d'effacement RGPD.

### 2.10 Diagnostics Techniques Facultatifs (Opt-In Explicite Uniquement)

**Règle d'activation** : rien n'est collecté au chargement ni en continu. Si l'utilisateur coche explicitement « Activer diagnostic temporaire (60 s) », le module affiche finalité, types collectés, durée, destination et bouton d'arrêt immédiat, puis :
- capture au plus **5 entrées** sur les **60 dernières secondes** (buffer circulaire borné en RAM uniquement) ;
- enregistre uniquement : erreurs JS normalisées (type + résumé filtré, sans pile complète ni secret), échecs HTTP normalisés (`method`, route générique sans query string/IDs, `status`, durée arrondie à 10 ms) — **zéro clic global, zéro keylogging, zéro saisie, zéro header/cookie/corps HTTP** ;
- **détache immédiatement les écouteurs et purge le buffer** dès la désactivation, l'expiration (60 s), l'annulation, la fermeture ou le changement d'utilisateur ;
- permet à l'étape **Vérifier** de décocher / retirer individuellement tout bloc de diagnostic avant copie, export ou envoi.

## 3. Matrice de Validation QA (18 Tests Obligatoires)

| ID | Scénario de Test | Procédure de Validation | Résultat Attendu |
| --- | --- | --- | --- |
| QA-01 | Clic sur un bouton d'action critique en mode Sélection | Activer le mode Sélection et cliquer sur un bouton déclenchant une action (ex: Supprimer, Payer). | L'action métier n'est pas exécutée. L'élément est sélectionné et le formulaire s'ouvre. |
| QA-02 | Fonctionnement sur modale native `<dialog open>` | Ouvrir une modale native HTML5 `<dialog>`, puis cliquer sur « Bug ou idée ? ». | L'overlay et le formulaire s'affichent au-dessus de la modale native sans être masqués. |
| QA-03 | Suppression dynamique de l'élément sélectionné | Sélectionner un élément animé ou temporaire qui disparaît immédiatement du DOM. | Le système conserve le snapshot minimal sûr et ne plante pas. |
| QA-04 | Élargissement de la zone sans perte de saisie | Saisir du texte dans la description, puis cliquer sur « Élargir la zone ». | Le composant cible remonte d'un niveau sûr, la description saisie est conservée. |
| QA-05 | Changement d'élément sans perte de saisie | Saisir un texte, cliquer sur « Changer d'élément », puis choisir un nouvel élément. | Le nouveau composant est associé et le texte précédemment saisi est conservé. |
| QA-06 | Annulation et fermeture via touche Échap | 1. Presser Échap en mode Sélection. 2. Presser Échap en mode Formulaire (avec texte). | 1. Quitte le mode Sélection. 2. Demande confirmation et purge un diagnostic opt-in actif à la fermeture. |
| QA-07 | Capture zone seule par défaut & écran complet séparé | Cocher « capture zone seule » (décochée par défaut), puis tester séparément l'option « écran complet ». | La vue zone seule n'exporte que la zone ; l'écran complet exige son propre accord et avertissement explicite. |
| QA-08 | Refus explicite de la capture d'écran | Refuser le dialogue `getDisplayMedia` lors de la soumission. | Pistes stoppées, avertissement non bloquant, retour enregistré sans image. |
| QA-09 | Blocage API / Environnement restreint | Simuler `SecurityError` sur `getDisplayMedia`. | Pistes stoppées dans `finally`, fallback manuel propre sans crash. |
| QA-10 | Zéro collecte silencieuse au chargement | Charger la page avec le module sans activer les diagnostics opt-in ; déclencher erreur JS, fetch 422 et clics. | `window.fetch` et `console.error` intacts (non patchés par défaut), zéro diagnostic ni clic enregistré. |
| QA-11 | Filtrage allowlist sur fixtures à secrets factices | Injecter secrets factices (`FAKE_API_KEY`, `Bearer FAKE_JWT`, query `?token=FAKE_SECRET`, `input.value`, `outerHTML` contenant PII) dans DOM/erreurs/routes opt-in. | Aucun HTML brut, aucune valeur de champ, aucune query string ni secret factice présent dans JSON, Markdown et ZIP (`[REDACTED]` / route `:id`). |
| QA-12 | Protection XSS dans la restitution | Injecter `<script>alert(1)</script>` dans titre et description. | Échappement strict dans l'aperçu, le texte copié, la liste « Mes retours » et `retours.md`. |
| QA-13 | Récit utilisateur non altéré en silence | Saisir un texte contenant un motif type jeton ou e-mail factice dans la description. | Le récit reste intact à l'identique ; un avertissement visible propose le masquage volontaire avant envoi. |
| QA-14 | Retrait individuel diagnostics et captures | À l'étape Vérifier avec diagnostics opt-in + 2 captures, cliquer sur « Retirer » pour chaque pièce. | Chaque image ou bloc diagnostic peut être retiré indépendamment avant enregistrement/export. |
| QA-15 | Opt-in / opt-out, expiration et changement d'utilisateur | Activer diagnostics opt-in, déclencher une erreur factice, puis désactiver / expirer / changer d'utilisateur. | Écouteurs restaurés immédiatement, buffer RAM et stockage purgés. |
| QA-16 | Désactivation sur données sensibles ou inconnues | Tester sur profil `santé`, `finance`, `mineurs` ou `à confirmer`. | Module et captures/diagnostics étendus désactivés par défaut jusqu'à configuration explicite. |
| QA-17 | Gestion de `QuotaExceededError` | Saturer `localStorage` avant enregistrement. | Erreur explicite, aucune perte de la saisie utilisateur. |
| QA-18 | Validité et purge complète de l'archive `.zip` | Exporter `.zip` puis exécuter « Nouvelle session ». | Archive contient `retours.md` + `retours.json` minimisés et images conservées ; purge remet tout à zéro. |

## 4. Prompt Maître pour Implémentation IA (Claude Code / Cursor)

```
Tu es un ingénieur Frontend Senior expert en HCI et en sécurité Web (Privacy-by-Design). Implémente le module « Document 08 — Bug ou idée ? » en appliquant strictement `PRIV-FEEDBACK` :
1. ACTIVATION CONDITIONNELLE :
   - Désactivé par défaut sur données de santé, finance, mineurs ou sensibilité inconnue (`à confirmer`). Configuration explicite par environnement. Zéro télémétrie silencieuse permanente.
2. ZÉRO COLLECTE AU CHARGEMENT & OPT-IN BORNÉ :
   - Ne patche ni `window.fetch`, ni `console.error`, ni les clics globaux au chargement.
   - Propose un opt-in explicite temporaire (60 s max, 5 entrées max) pour erreurs normalisées et échecs HTTP (`method`, route sans query string ni IDs réels, `status`, durée arrondie), avec arrêt immédiat et purge à l'annulation, expiration, sortie ou changement d'utilisateur.
3. ALLOWLIST STRUCTURÉE À LA SOURCE :
   - Ne capture ni `outerHTML`, ni texte métier du DOM, ni `input/textarea/select.value`, ni headers/cookies/corps/query strings. Garde uniquement ID de composant sûr, tag, rôle, géométrie, route générique, version et viewport.
   - Ne qualifie jamais un filtre regex d'anonymisation RGPD garantie. N'altère jamais silencieusement le récit utilisateur : affiche un avertissement et propose un retrait volontaire.
4. APERÇU & CAPTURE SÉPARÉS :
   - Étape Vérifier obligatoire avec aperçu exact et retrait individuel des diagnostics et de chaque capture.
   - Deux cases décochées par défaut : (a) capture zone seule (marge 160 px), (b) option séparée écran complet avec avertissement (getDisplayMedia ne masque rien automatiquement et ne vaut pas consentement juridique). Pistes toujours arrêtées dans `finally`. Interdiction sur données sensibles.
5. SÉCURITÉ & STOCKAGE :
   - Échappement XSS (`textContent` / échappement strict), validation `event.origin` sur `postMessage`, purge 7 j max + bouton « Nouvelle session », export ZIP local ou API authentifiée (CSRF, rate-limit, allowlist serveur, taille/MIME, isolation multi-utilisateur).
```
