# 02 — Template de Rapport d'Audit, Plan de Remédiation & Prompts d'Exécution

Statut : Référentiel Audit Global V2.2 · Skill : full-project-audit

## 1. Format du Rapport d'Audit 360°

```
# Rapport d'Audit 360° — [Nom du Projet]
- **Date :** AAAA-MM-JJ
- **Commit SHA / État Git :** [SHA ou non-git · clean / dirty]
- **Environnement :** [OS · versions outils]
- **Périmètre / Profondeur / Mandat :** [technique | UX/UI | global 360°] · [ciblé | exploratoire | exhaustif] · [lecture seule | propositions | exécution]
- **Profil appliqué :** [Noyau minimal / Web-SaaS / Desktop-CLI Local-First]
- **Vérifications réellement exécutées :** [commandes lancées et résultat exact, ou "Aucune commande exécutée"]
- **Limites de l'audit (Non vérifié) :** [ce qui n'a pas été testé ou exécuté]
## 1. Synthèse
- **Points forts à préserver :** [2 à 3 forces techniques, UX ou DA vérifiées]
- **Priorités (`P0` / `P1`) :** [résumé court des blocages majeurs]
- **Comptage :** `P0 : X` · `P1 : Y` · `P2 : Z` · `P3 : W`
- **Fiches lues :** [references/00-…, references/01-…]
## 1 bis. Couverture (obligatoire)
Une ligne par contrôle du profil appliqué (noyau compris), même sans constat. Bloc G dès qu'il y a une navigation. Pour les interfaces, joindre les parcours orientés, même les retours et les interruptions. Compter séparément couverture et écarts. Référencer les preuves partagées.

| Départ → destination | Contexte et action | Contrôle | Attendu | Observé et preuve | Résultat et suite |
| --- | --- | --- | --- | --- | --- |
| Exemple fictif, fiche → liste | Clavier, Échap pendant l’ouverture | CHK-UX-08 | Retour à la ligne active | Non fait, navigateur indisponible | Inconnu, rejouer avec puis sans mouvement |

| Contrôle | Statut | Preuve ou raison | Constats liés |
| :--- | :--- | :--- | :--- |
| `CHK-GOV-01` | Exécuté | `npm start` : serveur lancé sur le port 3000 | — |
| `CHK-SEC-01` | Lu dans le code | `git grep -l -iE "api[_-]?key\|secret"` (chemins seuls, ou scanner local `--redact` sans extrait brut) : 0 résultat ; `git log --all --oneline -- .env` vide ; si secret trouvé, consigner type + `fichier:ligne` + `[REDACTED]` | — |
| `CHK-SEC-03` | Lu dans le code | `src/api/auth.ts:42` | `AUD-01` |
| `CHK-QA-01` | Non fait | Aucune suite de tests dans le dépôt | `AUD-05` |
| `CHK-UX-04` | Non fait | Pas de navigateur disponible ; à jouer à 375 px | — |
Statuts : Exécuté (sortie de commande, valeur mesurée), Lu dans le code (`fichier:ligne`), Simulé, Non fait (raison).
- **Reste à faire :** [chaque ligne Non fait ou Simulé, et ce qu'il faut pour la passer]
## 2. Constats
| ID | Domaine | Gravité | Preuve | Localisation | Constat |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `AUD-01` | Sécurité | `P0` | `[CONSTATÉ DANS LE CODE]` | `src/api/auth.ts:42` | Vérification de propriété absente (`IDOR`) |
| `AUD-02` | UX/UI | `P1` | `[CONSTATÉ DANS LE CODE]` | `src/components/List.tsx:88` | Action sur `<div>` non accessible au clavier |
## 3. Détail & Correctifs (`P0` et `P1`)
### `AUD-01` (`P0`) — [Titre]
- **Constat & impact :** [explication factuelle]
- **Avant / Après :**
  - Avant : [extrait court]
  - Après : [extrait corrigé]
## 4. Opportunités de Transformation, Refonte & « Table Rase » (`AUDIT-TRANSFO` / `KISS`)
- **Opportunités structurelles (distinctes des bugs P0–P3) :** [architecture de l'info, workflows, DA/composition, design system, couplages code]
- **Arbitrage d'évolution :** [statu quo vs corrections ciblées vs modernisation incrémentale vs refonte majeure — motiver la conservation si UI déjà solide ; aucun gain chiffré inventé]
- **Complexités évitables :** [ce qui alourdit inutilement]
- **Cible & invariants à préserver :** [propositions ou maquettes avant/après si UI ; règles/contrats/données protégés]
- **Coûts & risques (incrémental vs réécriture) :** [arbitrage honnête]
## 5. Plan de Remédiation par Lots Atomiques
- **Lot 1 (`P0`) :** [fichiers, correctif, test de validation, procédure de retour arrière]
- **Lot 2 (`P1`) :** [fichiers, correctif, test de non-régression, contrôle de clôture]
- **Lot 3 (`P2`/`P3`) :** [nettoyage fichiers morts, mise à jour doc/changelog]
```

## 2. Prompt d'Audit à Copier-Coller

```
Applique le skill full-project-audit (en commençant par references/00-methodologie-audit-gravite.md et references/01-grille-inspection-multi-domaine.md).
Règles strictes :
1. Mode lecture seule par défaut : ne modifie aucun fichier, ne lance pas git push et n'exécute pas de commande destructive ou réseau non sûre sans confirmation explicite.
2. Sépare clairement ce que tu as réellement exécuté, ce que tu as lu dans le code (avec fichier:ligne), et ce qui reste non vérifié.
3. N'invente aucun score CVSS ni résultat de test non lancé.
4. Vérifie la sécurité, la cohérence du README.md, l'accessibilité/UX, les données et le principe KISS, puis termine par une Perspective Table Rase (avec comparaison coûts/risques) et un plan de remédiation par lots.
5. Remplis la table « Couverture » : une ligne par contrôle CHK du profil appliqué, avec son statut (Exécuté, Lu dans le code, Simulé, Non fait) et sa preuve ou sa raison. Si une ligne manque, déclare l'audit « partiel ».
6. SEC-AUDIT-REDACT : n'affiche, ne recopie ni ne journalise jamais la valeur brute, le préfixe/suffixe ou un extrait reconnaissable d'un secret (remplace par `[REDACTED]` avec type et `fichier:ligne`) ; ne teste jamais un jeton réel contre un service.
```

## 3. Règles pour les lots visuels (Retour terrain LunAndRun, novembre 2026)

- Tout lot qui modifie l'apparence de plus de deux écrans porte la mention **« maquette d'abord »** : maquettes cliquables validées par le propriétaire avant le code (voir `ux-ui-design`).
- Un retrait de cartes ou de décor s'accompagne toujours de la délimitation qui les remplace (filets, surfaces, titres) : ne jamais seulement supprimer.
- Chaque lot livré se termine par une section **« À regarder »** : les changements visibles écran par écran, avec où cliquer pour les voir (voir `release-deployment`).
