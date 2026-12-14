# 19 — Profils sectoriels et sélection contextuelle (architecture 4 couches)

À charger dès que `.agents/profile.md` ou le brief mentionne un secteur sensible ou un support particulier (issues #83, #84, #85).

## 1. Architecture à quatre couches et résolution de conflits

Tout écran applique quatre couches, du général au spécifique :

1. **Socle maison** : accessibilité [ACC-01..06] [N1], 8 principes internes [EXC-01] [N5], anti-slop [SLOP-02].
2. **Domaine / secteur** : règles propres aux risques du métier (plusieurs packs peuvent se cumuler, ex. santé + sport + mobile).
3. **Support & contexte d'usage** : bureau dense, mobile à une main, montre/objet connecté, hors ligne, faible luminosité.
4. **Projet** : marque, rôles, tâches fréquentes, contraintes légales ou budgétaires vérifiées.

**Arbitrage :** obligations légales et sécurité [N1] > prévention des erreurs et clarté de la tâche [N2]/[N3] > conventions du support [N4] > choix de marque [N5]. Le socle n'impose jamais de style graphique. Ne jamais faire de diagnostic réglementaire automatique : marquer les exigences juridiques « à faire valider par un expert réglementaire ».

## 2. Pack pilote A — Santé, finance et transactions à risque (#84)

- **Confirmation explicite et réversibilité** : toute action irréversible (virement, suppression, modification posologie/dossier) affiche montant/destinataire/impact exact, exige une confirmation nommée et sépare saisie, relecture et validation [N3].
- **Confidentialité sur l'écran** : aucune capture automatique du module de retours (`ux-feedback-module` désactivé sur données santé/finance) ; masquage optionnel des soldes/données sensibles en lieu public ; zéro secret ni donnée de santé dans les logs (`[REDACTED]`) [N1]/[N3].
- **Zéro fausse urgence, zéro motif trompeur** : interdiction stricte des comptes à rebours factices, cases pré-cochées ou boutons d'annulation cachés [N1]/[N5].
- **Clarté numérique et unités** : unité monétaire ou clinique toujours accolée à la valeur, chiffres tabulaires alignés, horodatage et source visibles sur toute mesure critique [N4].
- **À faire vérifier par expert** : conformité HDS/MDR/RGPD art. 9 (santé), PSD2/authentification forte et obligations financières locales selon juridiction.

## 3. Pack pilote B — Sport, objets connectés et usage terrain (#85)

- **Lisibilité en mouvement et faible luminosité** : cibles tactiles généreuses (≥ 44–48 px) sur écran principal d'effort, contraste renforcé pour soleil ou nuit, 1 à 3 métriques clés max pendant la séance (divulgation progressive pour le détail après séance) [N2]/[N3].
- **Hors ligne d'abord et synchronisation transparente** : enregistrer localement sans perte si le réseau coupe, afficher clairement l'état « non synchronisé » vs « synchronisé », éviter toute perte de séance en cours [N4].
- **Honnêteté des mesures et capteurs** : distinguer mesure capteur, valeur estimée/calculée et saisie manuelle ; afficher la fraîcheur des données et gérer le cas capteur absent ou permissions refusées [N4]. Pour chaque statistique affichée, passer la règle « compare quoi / comparaison juste (même exercice, même version) / à quoi ça sert » (`ux-dataviz-admin` fiche `12`), en privilégiant les écarts en `mm:ss` aux pourcentages qui mélangent des séances différentes [N6].
- **Économie de batterie et mouvement** : pas d'animation continue ou de polling agressif pendant l'effort ; respecter `prefers-reduced-motion` [N1]/[N4].

## 4. Approfondissement autonome hors pack & pont multi-disciplines

Si le projet appartient à un domaine hors des packs ci-dessus (ex. cartographie de flux ITSM/GLPI, pilotage de projets hospitaliers, logistique, énergie) ou mêle plusieurs enjeux complexes :

1. **Ne pas se limiter au seul UX** : sélectionner 2 à 5 disciplines complémentaires selon la carte de `start-here/references/contextualisation-autonome.md` (statistiques/qualité des données `ux-dataviz-admin` `11–13`, automates/sécurité `clean-code-security` `06–08`, transactions/données `api-data-architecture` `04–05`, observabilité `qa-perf-observability` `04`, revue `design-excellence-review` `01`).
2. **Extraire 3 à 5 invariants métier** propres au contexte avant de dessiner : objets réels, propagation des pannes ou risques d'erreur critique, acteurs, seuils de décision, exigences de confidentialité.
3. **Combler les manques honnêtement** : vérifier sur sources primaires ou documentation locale si disponible ; sinon poser des hypothèses explicites `[N6] À CONFIRMER` et signaler ce qui requiert un avis d'expert métier/réglementaire (sans diagnostic réglementaire automatique).
4. **Produire un Référentiel d'excellence contextualisé court** (enjeu, invariants métier, 8 principes Apple `#70`, exigences données/systèmes, direction artistique libre hors cliché, critères d'évaluation) avant de figer écrans ou maquettes — uniquement sur les chantiers de Palier 2/3, jamais sur un petit correctif.
