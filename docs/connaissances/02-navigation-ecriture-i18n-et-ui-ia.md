# Cahier 02 · Navigation, écriture d'interface, i18n, UI d'agents et anti-patterns

Comment structurer menus, recherche, textes d'action, internationalisation et interfaces d'assistants IA sans tomber dans les motifs génériques. Sources : `ux-forms-navigation` (`13`) et `ux-ui-design` (`07`, `12`).

---

## 1. Architecture de l'information & Wayfinding (`[IA-01..03]`, `[WAY-01..02]`)

- **Parler la langue des tâches, pas de la base de données (`[IA-01]` `[N2]`/`[N3]`)** : organiser menus et filtres selon les objectifs des utilisateurs (vérifiés par tri de cartes réel si accessible), jamais selon le nom des tables SQL ou l'organigramme interne (« Entités / Référentiels »).
- **Coupler navigation et recherche dès `> 20` entrées (`[IA-02]` `[N3]`)** : recherche tolérante aux fautes/accents avec page « 0 résultat » constructive (suggestions + bouton de réinitialisation).
- **Les 4 repères permanents du wayfinding (`[WAY-01]` `[N3]`)** : à tout endroit — même en ouvrant directement un lien profond partagé — la personne répond sans effort à :
  1. *Où suis-je ?* (`<h1>` + entrée active visible) ;
  2. *D'où viens-je ?* (fil d'Ariane hiérarchique distinct du bouton `Précédent`) ;
  3. *Où aller ensuite ?* ;
  4. *Comment revenir* sans perdre filtres ni saisie ?
- **Sobriété systémique (`[SYSD-01..02]` `[N3]`/`[N4]`)** : garder mêmes termes, états et unités entre web, mobile, e-mails, PDF et support ; retirer tout ornement ou badge qui n'aide ni à comprendre ni à agir (Dieter Rams : « moins mais mieux »).

## 2. UX Writing en 3 temps (`[UXW-01..03]`)

- **Libellés explicites (`[UXW-01]` `[N3]`)** : *verbe + objet exact* annonçant la conséquence (« Supprimer le brouillon », « Exporter en CSV »), jamais `OK` / `Oui` / `Continuer` seuls sur une décision critique.
- **Erreurs en 3 temps (`[UXW-02]` `[N3]`)** : (1) ce qui bloque en langage clair, (2) pourquoi, (3) comment corriger immédiatement — sans code HTTP brut ni humour hors de propos sur un paiement ou incident (`[UXW-03]` `[N4]`).

## 3. Internationalisation & localisation vérifiables (`[I18N-01..04]`)

- **Expansion +40 % & pas de traduction fictive (`[I18N-01]` `[N3]`/`[N4]`)** : activer uniquement les langues réellement ciblées ; prévoir `+30–40 %` de place en dimensions intrinsèques (`fit-content`, retour à la ligne libre), jamais `width: 120px` ni `ellipsis` sur un bouton clé.
- **Propriétés logiques & bidi mixte RTL (`[I18N-02]` `[N3]`)** : écrire `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start` au lieu de `left`/`right`. En arabe/hébreu (`dir="rtl"`), encadrer URLs, montants ou identifiants LTR par `<bdi>` / `dir="auto"` et **ne pas retourner toutes les icônes** mécaniquement (inverser les flèches de navigation, conserver horloges et coches).
- **Pluriels CLDR (`[I18N-03]` `[N4]`)** : proscrire `'message' + (n > 1 ? 's' : '')` — utiliser `Intl.PluralRules` car les langues gèrent jusqu'à 6 catégories (`zero`, `one`, `two`, `few`, `many`, `other`).
- **Locale d'affichage ≠ devise réelle (`[I18N-04]` `[N4]`)** : séparer explicitement langue d'interface (`en-GB`), devise facturée (`EUR`) et fuseau IANA (`Europe/Paris`, gestion DST et signes négatifs). Éviter tout stéréotype culturel figé par drapeau (`doi:10.1007/s10209-026-01365-0`, notice `[N2]`).

## 4. Interfaces pour assistants IA & observabilité d'agents (`[AIUI-01..04]`)

En complément des directives Amershi et al. (CHI 2019 `[N2]`) et Google PAIR (`[N3]`) :

| Règle | Ce que l'interface doit offrir | Ce qu'il faut bannir |
|---|---|---|
| **`[AIUI-01]` Aperçu / diff** `[N3]/[N4]` | Comparaison avant/après et acceptation bloc par bloc avant d'écraser un document | Écraser tout un fichier silencieusement sur un simple clic |
| **`[AIUI-02]` Arrêt & annulation** `[N3]` | Bouton « Arrêter » focalisable au clavier pendant le streaming + « Annuler » en 1 clic | Interface bloquée jusqu'à la fin d'une longue génération |
| **`[AIUI-03]` Provenance vraie** `[N3]` | Sources cliquables et état réel des outils | Théâtre factice (« Analyse des neurones… ») masquant l'état réel |
| **`[AIUI-04]` Observabilité d'agent** `[N3]/[N4]` *(patron `affectUI`)* | Ligne d'appel d'outil dépliable (nom, statut, durée, arguments/résultat, *Réessayer*), arbre sous-agents & cascade temps/coût repliables, boîte d'approbation humaine centralisée | Exécuter des chaînes opaques d'outils ou demander 10 validations éparpillées |

## 5. Synthèse des 22 anti-patterns UX (sans dogmatisme, `#182`)

Toujours distinguer **défaut mesurable** (zéro exception : *Fake Affordance*, *False Feedback*, *Layout Shift*, *Dead-end Empty State*, *Dark Patterns*, *Disabled Trap* sans explication) et **choix contextuel avec exception légitime** :
- *Card Soup / Nested Cards* → espacements et filets `1 px`, `<= 2` surfaces (exception : fiches hétérogènes comparatives).
- *False Hierarchy / Over-decoration* → 1 action primaire nette.
- *Modal Hell / Confirmation Fatigue* → édition inline / tiroir / Toast *Annuler* (exception : actes irréversibles ou critiques).
- *Icon-only / Mystery Meat / Hover-only* → libellés accessibles et alternatives clavier/tactiles (exception : conventions universelles documentées en table `13`).
- *Scroll Hijacking / Animation Overload* → scroll natif + `prefers-reduced-motion` (exception : scène éditoriale courte et réversible sans piège clavier `[MOT-01]`).
- *Excessive Whitespace / Premature Truncation* → densité adaptée au mode (`opérer` vs `lire`) et texte lisible sans `...` abusif.
- *One-size-fits-all UI / Decorative Badges / Fake Data Design* → composition dictée par la tâche, statuts triplement codés, tests sur chaînes longues/vides (`S33`).
