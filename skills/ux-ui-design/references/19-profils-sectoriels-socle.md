---
title: Profils sectoriels et sélection contextuelle (architecture 4 couches)
issues: "#83, #84, #85, #86, #87"
---

# 19 — Profils sectoriels et sélection contextuelle (architecture 4 couches)

À charger dès que `.agents/profile.md` ou le brief mentionne un secteur sensible ou un support particulier (issues `#83`, `#84`, `#85`, `#86`, `#87`).

## 1. Architecture à quatre couches et résolution de conflits

Tout écran applique quatre couches, du général au spécifique :

1. **Socle maison** : accessibilité [ACC-01..06] [N1], 8 principes internes [EXC-01] [N5], anti-slop [SLOP-02].
2. **Domaine / secteur** : règles propres aux risques du métier (plusieurs packs peuvent se cumuler, ex. santé + sport + mobile).
3. **Support & contexte d'usage** : bureau dense, mobile à une main, montre/objet connecté, hors ligne, faible luminosité.
4. **Projet** : marque, rôles, tâches fréquentes, contraintes légales ou budgétaires vérifiées.

**Arbitrage :** obligations légales et sécurité [N1] > prévention des erreurs et clarté de la tâche [N2]/[N3] > conventions du support [N4] > choix de marque [N5]. Le socle n'impose jamais de style graphique. Ne jamais faire de diagnostic réglementaire automatique : marquer les exigences juridiques « à faire valider par un expert réglementaire ».

## 2. Pack A — Santé, finance et transactions à risque (`#84`)

### Santé (`[MED-01..04]`)
- **[MED-01] Contexte patient/épisode persistant** [N3] : garder nom/identifiant minimal visible sur toute action critique et prévenir la confusion d'homonymes ou d'onglets croisés.
- **[MED-02] Unités, date/heure, source et fraîcheur** [N3] : afficher l'unité, l'horodatage et distinguer mesure corrigée, estimée ou manquante ; aucun diagnostic inventé.
- **[MED-03] Hiérarchie des alertes sans alarme-fatigue** [N2] : classer selon gravité et action attendue (jamais couleur seule) ; limiter les modales bloquantes aux risques avérés.
- **[MED-04] Permissions par rôle et confidentialité d'écran** [N1]/[N3] : contrôles serveur par rôle, zéro patient réel en démo, masquage optionnel en lieu partagé et `ux-feedback-module` désactivé sur données santé/finance.

### Finance & paiement (`[FIN-01..04]`)
- **[FIN-01] Devises, signes et soldes distincts** [N4] : devise accolée, `tabular-nums`, solde disponible séparé du solde comptable, zéro calcul monétaire en `float` binaire.
- **[FIN-02] Transparence avant engagement** [N1]/[N3] : montant total, frais, récurrence, bénéficiaire et condition d'annulation lisibles avant validation (zéro fausse urgence ni case pré-cochée).
- **[FIN-03] États financiers honnêtes** [N3] : séparer observé, prévu, en attente, confirmé, annulé et échoué ; jamais de faux succès avant confirmation serveur.
- **[FIN-04] Anti-double débit** [N4] : clé d'idempotence et rapprochement serveur (`api-data-architecture` `04`) ; un bouton désactivé côté client ne protège jamais d'un double appel.

*À faire valider par expert réglementaire : HDS/MDR/RGPD art. 9 (santé), PSD2/authentification forte et droit financier local selon juridiction.*

## 3. Pack B — Sport, objets connectés, média et expériences immersives (`#85`)

- **Sport & wearables** (`[SPT-01..03]`) : pendant l'effort, 1–3 métriques clés en cibles tactiles ≥ 44–48 px avec contraste soleil/nuit [N2]/[N3] ; mode hors ligne sans perte + statut « synchronisé / en attente » [N4] ; distinction capteur vs estimation + règle « compare quoi / juste ou pas / à quoi ça sert » (`ux-dataviz-admin` `12`), écarts en `mm:ss` plutôt qu'en `%` hétérogènes [N6].
- **Média & culture** (`[MEDI-01..02]`) : lecture/pause/progression/volume accessibles clavier et tactile, sous-titres/transcriptions disponibles, reprise de position explicite et **aucun autoplay sonore non sollicité** [N1]/[N4].
- **Jeu & immersif** (`[GAME-01..02]`) : confort vestibulaire (`prefers-reduced-motion`, zéro flash > 3 Hz [N1]), remappage de commandes si pertinent et choix d'achat sans mécanisme trompeur.

## 4. Pack C — SaaS métier, industrie, outils créatifs & collaboration (`#86`)

- **[SAAS-01] Productivité clavier & opérations par lot** [N3]/[N4] : raccourcis découvrables (`/` recherche, `⌘K` actions, navigation liste), sélection multiple, annulation réversible (`Ctrl+Z` / toast *Annuler*) sur modifications non destructives.
- **[SAAS-02] Édition concurrente et brouillons sûrs** [N4] : statut de sauvegarde explicite (« enregistré », « brouillon local », « conflit »), verrouillage optimiste ou résolution manuelle lors d'éditions multi-utilisateurs, jamais d'écrasement silencieux.
- **[SAAS-03] Densité utile et inspecteur contextuel** [N3] : en vue de production (`opérer`), privilégier tables triables/filtrables, split-view et inspecteur latéral pour l'objet sélectionné plutôt que cascades de cartes ou modales imbriquées.

## 5. Pack D — E-commerce, services publics, IA & éducation (`#87`)

- **[ECOM-01] Commerce transparent sans dark pattern** [N1]/[N3] : prix complet frais de livraison/taxes inclus dès que calculable, disponibilité honnête sans faux compte à rebours, résiliation aussi simple que l'abonnement.
- **[ECOM-02] Services publics & accessibilité universelle** [N1] : langage clair (< 25 mots/phrase, acronymes définis), parcours faisable sans création de compte préalable pour les démarches courantes si la loi l'autorise, accès alternatif et conformité RGAA/WCAG vérifiable.
- **[ECOM-03] Éducation & produits IA** [N2]/[N3] : progression explicite sans séries punitives (*streaks* culpabilisants) ; pour les assistants IA, distinction visuelle contenu généré vs donnée vérifiée, limites affichées et contrôle humain (`12-coga-humain-ia-ethique-i18n.md` et `23-confiance-calibree-et-credibilite.md`).

## 6. Approfondissement autonome hors pack & pont multi-disciplines

Si le projet appartient à un domaine hors des packs ci-dessus (ex. cartographie ITSM/GLPI, logistique, énergie) ou mêle plusieurs enjeux complexes :

1. **Sélectionner 2 à 5 disciplines complémentaires** via `start-here/references/contextualisation-autonome.md` (`ux-dataviz-admin` `11–13`, `clean-code-security` `06–09`, `api-data-architecture` `04–06`, `qa-perf-observability` `02–04`, `design-excellence-review` `01`).
2. **Extraire 3 à 5 invariants métier** propres au contexte avant de dessiner : objets réels, propagation des pannes ou risques d'erreur critique, acteurs, seuils de décision, confidentialité.
3. **Combler les manques honnêtement** : vérifier sur sources primaires ou documentation locale ; sinon poser des hypothèses explicites `[N6] À CONFIRMER` et signaler ce qui requiert un expert métier/réglementaire.
4. **Produire un Référentiel d'excellence contextualisé court** (enjeu, invariants métier, 8 principes Apple `#70`, exigences données/systèmes, direction artistique libre hors cliché, critères d'évaluation) avant de figer écrans ou maquettes — uniquement sur les chantiers de Palier 2/3, jamais sur une retouche locale.
