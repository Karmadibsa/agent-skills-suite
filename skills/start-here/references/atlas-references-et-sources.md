---
title: Atlas des référentiels design & sélection contextuelle 4 couches
issues: "#78, #79, #82, #83"
---

# Atlas des référentiels design & sélection contextuelle

Répertoire consultable par domaine et spécialité (`#78`, `#79`, `#82`, `#83`). Règle d'or : **taille d'entreprise ≠ preuve scientifique**. On extrait principes structurants et bonnes pratiques sans jamais cloner la charte visuelle ni la marque d'un tiers (`[ORI-01]`).

## 1. Atlas par domaine et spécialité (`[ATLAS-01]`)

| Domaine | Référence & URL officielle vérifiée | Apport principal à retenir | Limite & statut d'accès |
|---|---|---|---|
| **Socle transversal** | Apple HIG (`developer.apple.com/design/human-interface-guidelines/design-principles`), Material 3 Expressive (`m3.material.io`), Fluent 2 (`fluent2.microsoft.design`), WCAG 2.2 (`w3.org/TR/WCAG22/`), ISO 9241-210 (`iso.org/standard/77520.html`), Dieter Rams (`vitsoe.com/us/about/good-design`) | 8 principes maison Apple (`EXC-01` `[N5]`), expressivité utile M3, inclusion situative Fluent, contraste/reflow/clavier WCAG (`[N1]`), durabilité/sobriété Rams (`[N4]/[N5]`) | WCAG = texte normatif `[N1]` ; ISO = notice publique (norme payante) ; Apple/M3/Rams = doctrines `[N3]/[N5]` non universelles |
| **Fintech & paiement** | Stripe (`stripe.com/resources/more/checkout-ui-strategies-for-faster-and-more-intuitive-transactions`), Visa (`design.visa.com`), JPMorgan Salt (`saltdesignsystem.com`), PayPal Fastlane (`developer.paypal.com/platforms/checkout/fastlane/reference`) | Craft transactionnel, transparence frais/totaux, états honnêtes, tableaux financiers denses (`FIN-01..04`) | Guides professionnels `[N3]/[N4]` ; les obligations légales relèvent d'un conseil local (`PSD2`, etc.) |
| **SaaS, industrie & outils dev** | Amazon Cloudscape (`cloudscape.design`), IBM Carbon (`carbondesignsystem.com`), SAP Fiori (`sap.com/design-system/`), Salesforce Lightning (`lightningdesignsystem.com`), GitHub Primer (`primer.github.io/design/`), Palantir Blueprint (`blueprintjs.com`), Siemens iX (`ix.siemens.io`) | Densité opératoire, tableaux/filtres complexes, cohérence par rôle, ergonomie clavier dev et consoles industrielles | Ne jamais imposer React ou les tokens visuels propriétaires de ces systèmes (`[N4]`) |
| **E-commerce & omnicanal** | Shopify Checkout UX (`shopify.dev/docs/apps/build/checkout/ux-for-checkout`), Baymard Institute (`baymard.com/research/checkout-usability`) | Checkout clair, adresse/livraison lisibles, zéro frais cachés (`ECOM-01`) | Pages publiques Baymard `[N3]` uniquement (corpus payant non accessible, ne pas citer d'articles payants) |
| **Média, sport & terrain** | Spotify Design (`medium.com/spotify-design/introducing-spotifys-new-design-principles-c99c58ed7558`), BBC GEL (`bbc.github.io/gel/components/video-controls/`), Garmin Connect IQ UX (`developer.garmin.com/connect-iq/user-experience-guidelines/`), NHS Service Standard (`service-manual.nhs.uk`) | Relevancy/Human/Unified, contrôles média sans autoplay, écrans d'effort à faible interaction, culture clinique | Adapter au secteur français/européen ; exclure tout mécanisme d'engagement addictif |
| **IA & collaboration** | Microsoft HAX (`microsoft.com/en-us/haxtoolkit/ai-guidelines/` — Amershi CHI 2019), Google PAIR (`pair.withgoogle.com/guidebook-v2/`), HEART (`research.google/pubs/...` — Rodden et al. 2010) | Expliciter limites IA, contrôle humain, récupération facile, métriques HEART sans dark patterns | HEART = cadre d'évaluation `[N3]` ; Amershi CHI 2019 = étude/recommandations `[N2]/[N3]` |

## 2. Sélection contextuelle en 4 couches (`[ATLAS-02]`, `#83`)

Combiner explicitement au cadrage (`start-here` + `ux-ui-design/references/19`) sans jamais choisir un seul label figé :
1. **Socle maison** (`ACC-01..06` `[N1]` + `EXC-01` `[N5]` + `SLOP-02`) ;
2. **Domaine(s) métier** (cumul possible : ex. *Santé + IA* ou *Fintech + SaaS*) ;
3. **Support & contexte** (*desktop dense*, *mobile 1 main*, *montre*, *hors ligne*, *plein soleil*) ;
4. **Projet** (rôles, marque, budget, contraintes juridiques à faire valider).

*En cas de retouche locale (Palier 1)* : ne pas recharger cet atlas ni les 4 couches ; conserver les choix déjà posés dans `.agents/profile.md`.

## 3. Protocole d'ajout au corpus (`[ATLAS-03]`, `#83`)

Toute nouvelle référence ou fiche issue d'un guide externe suit 4 verrous obligatoires :
1. **Lire la source primaire accessible** (URL/version/date, jamais un titre ou résumé LLM seul).
2. **Séparer niveau de preuve** (`[N1]`–`[N6]`) et indiquer ce qui a été écarté ou rejeté et pourquoi.
3. **Réécrire dans nos mots** en règle testable (`ID`, déclencheur, exception, contre-exemple, recette).
4. **Tester l'impact** par au moins un scénario `evals/` avant d'ajouter une fiche.
