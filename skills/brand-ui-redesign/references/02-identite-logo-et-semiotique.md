---
title: Identité de marque, logo SVG, sémiotique et Distinctive Brand Assets
issues: "#72"
---

# 02 — Plateforme de marque, logo SVG, sémiotique et Distinctive Brand Assets

Complète `01-methode-refonte-globale.md` et `ux-art-direction` pour bâtir une identité complète, reconnaissable au-delà du logo, déclinable sur tous points de contact et mesurable sans prétention factice (`#72`).

## 1. Plateforme de marque courte (avant toute couleur)

Remplir en 5 lignes concrètes :
1. **Mécanisme singulier** : ce que ce produit permet de faire mieux ou différemment, sans slogan creux (`S17`).
2. **Public & contexte réel** : où l'utilisateur ouvre l'outil et quelles références crédibles il consulte ailleurs.
3. **Ton de voix & identité verbale (`[DBA-01]`, `#72`)** : 3 adjectifs opérationnels + **5 mots interdits**, déclinés par contexte (**interface / erreur / support / marketing**) — jamais d'humour déplacé sur incident critique (`ux-forms-navigation` `13`).
4. **Concept visuel source** : tiré d'un objet ou geste réel du domaine (carnet, jauge, rail, encoche), jamais d'une mode SaaS.
5. **Palette hors cliché (`S25`)** : refuser la couleur réflexe du secteur ; définir fond principal, surface, encre, accent fonctionnel et sémantique d'état.

## 2. Distinctive Brand Assets & système d'actifs (`[DBA-02..03]`, `#72`)

D'après Ward, Yang, Romaniuk & Beal (2020, *Journal of Brand Management*, `doi:10.1057/S41262-020-00187-6`, notice `[N2]`) : **originalité subjective ≠ reconnaissance et attribution réelle**. Le test interne du logo caché (`ORI-01`) reste une **heuristique de conception**, jamais une mesure statistique de notoriété publique.

- **[DBA-02] Travailler les actifs distinctifs durables** [N2, N5] : combiner au maximum `2–3` marqueurs forts et stables plutôt que tout surcharger :
  - **Symbole / logotype SVG tracé à la main** (`viewBox="0 0 32 32"`, `<= 5` primitives lisibles dès `16×16 px`, versions `logo-complet.svg`, `favicon.svg`, monochrome `currentColor`, espace de protection) ;
  - **Typographie & grammaire de formes** (couple de fontes + rayons/bordures propres) ;
  - **Motion branding sobre (`[DBA-03]`)** : une signature rythmique discrète (courbe/geste unique en ouverture ou bascule, coupée sous `prefers-reduced-motion`), sans jingle sonore imposé.
- **Refus stricts** : initiale sur carré dégradé (`S15`), point final décoratif (`S24`), copie d'actifs ou d'icônes d'une marque existante (`[ORI-01]`).

## 3. Grammaire sémiotique & déclinaison multi-supports

- **Tableau Signe → Sens unique → Emplacement** : un jeu SVG unifié unique, chaque icône utilitaire accompagnée d'un libellé accessible (`S27`), statuts triplement codés (couleur + forme/icône + texte) et divulgation progressive (`<details>` au niveau 2).
- **Cohérence des points de contact (`#72`)** : vérifier au moins 3 surfaces concrètes (interface web/mobile, e-mails transactionnels/PDF, documentation ou présentation HTML) sous mêmes tokens, mêmes noms et contrastes `>= 4,5:1` en monochrome/petite taille.
- **Limite juridique** : la disponibilité juridique d'un nom ou d'une marque déposée (INPI/EUIPO) reste hors périmètre technique ; signaler à faire vérifier par conseil compétent.

## 4. Sources & recette

- **Sources vérifiées** : Ward et al. (2020 `doi:10.1057/S41262-020-00187-6`, notice `[N2]`), `ux-art-direction` `08`/`09`/`10`, WCAG 2.2 `[N1]`.
- **Recette** : inspecter logo en `16×16 px` et monochrome `currentColor`, vérifier la charte sur 3 points de contact réels (web, mobile, e-mail/doc), et distinguer explicitement heuristique du logo caché vs test public réel.
