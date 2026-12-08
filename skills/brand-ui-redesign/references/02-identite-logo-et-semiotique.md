---
title: Identité de marque, logo SVG et grammaire sémiotique
---

# Plateforme de marque, logo SVG et sémiotique produit

## 1. Plateforme de marque courte (avant toute couleur)

Remplir en 5 lignes concrètes :

1. **Mécanisme singulier** : ce que ce produit permet de faire mieux ou différemment, en une phrase sans slogan creux (`S17`).
2. **Public & contexte réel** : où la personne ouvre l'outil (atelier, canapé, métro, bureau calme) et ce qu'elle regarde ailleurs.
3. **Ton de voix** : 3 adjectifs opérationnels (ex. *direct, artisanal, sans jargon*) + **5 mots interdits**.
4. **Concept visuel source** : tiré d'un objet ou geste réel du domaine (carnet, jauge, tranche horaire, onglet physique), jamais d'une mode SaaS.
5. **Palette hors cliché (`S25`)** : refuser la couleur réflexe du secteur et définir fond principal, surface, texte, accent fonctionnel et sémantique d'état.

## 2. Système de logo SVG propre

- **Composition minimale** : un symbole géométrique tracé à la main en `<svg viewBox="0 0 32 32">` (<= 5 primitives simples, traits ou formes fermées lisibles sans détail microscopique) + le nom du produit composé avec la typographie de la marque.
- **Déclinaisons obligatoires** :
  - `logo-complet.svg` (symbole + mot, usage en-tête et vitrine),
  - `favicon.svg` (symbole seul lisible à `16×16 px`),
  - variantes `currentColor` (pour fond clair, fond sombre et monochrome).
- **Refus stricts** : aucune initiale générique posée sur un carré dégradé (`S15`), aucun point final décoratif (`S24`), aucune copie d'un logo ou jeu d'icônes de marque existante (`[ORI-01]`).

## 3. Grammaire sémiotique & divulgation

- Fixer avant les maquettes un tableau **Signe → Sens unique → Emplacement** :
  - chaque icône utilitaire SVG vient d'un jeu unifié unique (ex. Lucide, Heroicons, Phosphor, Tabler ou Keyline Icons — vérifier la licence), porte un seul sens et un `aria-label` explicite (`S27`),
  - chaque état (en cours, avertissement, erreur, validé) associe couleur + forme/icône + libellé clair,
  - toute option qui n'est pas indispensable à l'action du moment passe au niveau 2 (`<details>` ou panneau dépliable) : divulgation progressive par défaut.
