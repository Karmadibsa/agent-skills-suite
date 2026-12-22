# 02 · Données structurées Schema.org (JSON-LD)

Les données structurées aident les moteurs classiques et certains systèmes d'extraction à identifier **qui** publie, **quel** est l'objet de la page et **quelles relations** relient ces entités, sans deviner depuis le seul texte brut.

## 1. Principe de véracité (`[SEO-07]` `[N3]`/`[N4]`)

- Privilégier **JSON-LD** dans `<script type="application/ld+json">` (recommandé par Google Search Central, plus maintenable que Microdata/RDFa car découplé des classes CSS).
- **Règle d'alignement 1:1** : chaque information déclarée en JSON-LD (nom, poste, description, prix, disponibilité, date de mise à jour, auteur, note) **doit figurer de manière visible et exacte sur la page**. Déclarer des avis inventés (`AggregateRating`), des offres fausses ou du texte invisible expose le site à une action manuelle Google pour spam de données structurées (`[N3]`).
- Ne pas empiler 10 schémas décoratifs inutiles : ne baliser que les entités réellement centrales sur la page.

## 2. Patrons JSON-LD minimaux par contexte (`[SEO-08]` `[N4]`)

### A. Portfolio professionnel / profil individuel (`Person` + `WebSite`)

Utile sur la page d'accueil d'un portfolio pour désambiguïser votre nom, votre activité, votre site canonique et vos profils vérifiables (`sameAs`).

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Prénom Nom",
  "jobTitle": "Intitulé exact visible sur la page",
  "url": "https://exemple.fr/",
  "sameAs": [
    "https://github.com/identifiant",
    "https://www.linkedin.com/in/identifiant/"
  ]
}
</script>
```

### B. Outil logiciel, suite ou projet open source (`SoftwareApplication` / `SoftwareSourceCode`)

Adapter uniquement les champs vrais et visibles (ne jamais inventer `aggregateRating` ni `offers` si absent) :

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Nom de l'outil",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "url": "https://exemple.fr/",
  "description": "Description factuelle visible dans la page."
}
</script>
```

### C. Documentation technique, article ou étude de cas (`TechArticle` / `Article`)

- Renseigner `headline`, `author` (lié au `@type: "Person"` ou `"Organization"`), `datePublished` et `dateModified` en ISO 8601 (`YYYY-MM-DD`) **uniquement si ces dates sont exactes et affichées**.
- Pour une hiérarchie multi-niveaux (`/connaissances/`, `/projets/mon-projet/`), ajouter `BreadcrumbList` reflétant le fil d'Ariane réel visible à l'écran.

### D. Note importante sur `FAQPage` (`[N3]`)

[Google n'affiche plus les résultats enrichis FAQ depuis mai 2026](https://developers.google.com/search/updates). Garder la FAQ utile et visible. Réserver `FAQPage` à un consommateur identifié. Tester la cohérence des faits selon les [règles Google](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Les clés techniques comme `@context` n’ont pas à être imprimées dans la page.

## 3. Contrôle avant livraison

1. Valider que chaque bloc `<script type="application/ld+json">` se parse sans erreur (`python -m json.tool` ou `JSON.parse`), sans virgule traînante ni guillemet non échappé.
2. Vérifier chaque URL dans `url`, `sameAs`, `image` (URL absolue `https://...`, jamais de chemin relatif).
3. Si un test externe (Google Rich Results Test / Schema Markup Validator) n'a pas été exécuté hors ligne, le noter explicitement **`Non fait`** dans le rapport final.
