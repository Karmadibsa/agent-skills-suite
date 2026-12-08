# 09 — Sens des couleurs, associations culturelles et test terrain

Règle d'honnêteté : il n'existe pas de « loi universelle » liant une teinte à une émotion unique ; les associations dépendent du contexte culturel, du secteur et du contraste réel `[N3, N5]`. Ne jamais présenter un stéréotype (« le bleu inspire toujours confiance ») comme un fait scientifique `[N2]`.

## 1. Repères d'usage par famille chromatique

| Teinte / Famille | Lectures courantes (contexte occidental) | Usages justifiés | Risque / confusion fréquente | Preuve |
| --- | --- | --- | --- | --- |
| **Bordeaux / Lie-de-vin** | Maturité éditoriale, artisanat, culture, presse spécialisée, luxe discret | Accent éditorial, marque personnelle affirmée, fond sombre chaleureux | Trop sombre sur fond anthracite sans éclaircissement ; confusion possible avec erreur critique si voisin du rouge vif | `[N3, N5]` |
| **Rouge signal (`#C82323`–`#DC2626`)** | Alerte, urgence, arrêt, action forte assumée (design suisse, presse, métro) | Bouton principal franc, indicateur d'erreur ou d'état critique (doublé par icône/texte) | Surcharge d'alerte s'il sert à décorer des zones non cliquables | `[N1 WCAG 1.4.1, N3]` |
| **Bleu / Indigo** | Outil technique, institutionnel, banque, logiciel SaaS | Repère de lien, navigation structurante, graphique comparatif multi-séries | Cliché SaaS interchangeable s'il s'accompagne de dégradés violet-cyan (`S4`, `S25`) | `[N3, N5]` |
| **Vert sapin / Émeraude** | Validation, conformité, succès, progression saine | État vérifié (`✓`), métrique en hausse, domaine environnemental sobre | Pastel menthe générique sur santé/écologie (`S25`) ; daltonisme rouge/vert si non doublé par texte/icône | `[N1 WCAG 1.4.1, N3]` |
| **Ocre / Laiton (`#B45309`–`#EAB86B`)** | Instrument de mesure, atelier, papier ancien, distinction éditoriale sur fond sombre | Repère sur mur sombre, avertissement modéré sur fond adapté | Faible contraste sur fond blanc / crème (`<= 3:1` en texte courant si clair) | `[N1 WCAG 1.4.3, N5]` |
| **Obsidienne / Ardoise sombre** | Focalisation, galerie, outil créatif/technique, économie d'éblouissement nocturne | Vitrine spectaculaire, outil pro, lecteur média | Noir pur `#000000` agressif ; texte secondaire gris illisible sur gris (`S7`) | `[N1, N3]` |
| **Ivoire / Écru chaud** | Lecture longue, édition, papier physique, clarté calme | Document, portfolio, tableau éditorial | Fade et plat (`S29`) sans contraste net d'encre (`>= 7:1`) ni structure | `[N2 lisibilité, N5]` |

## 2. Protocole en 4 étapes pour tester une association

Avant de verrouiller une couleur d'identité (en mode `persuader` ou `exposer`) :

1. **Test des contrastes réel (`[N1]`)** : mesurer chaque paire texte/fond et bordure/fond en clair et en sombre (`>= 4,5:1` texte normal, `>= 3:1` grand titre et composant UI). Si un bordeaux ou un ocre échoue sur son fond cible, ajuster la luminance OKLCH sans changer l'intention.
2. **Test en contexte réel (jamais en carré isolé `[N3]`)** : poser la couleur à sa surface d'apparition réelle (~10 % accent, ~30 % structures, ~60 % neutres). Un bordeaux élégant sur un petit titre peut alourdir toute la page s'il couvre un panneau entier.
3. **Test des 3 mots spontanés (`[N6]`)** : montrer une capture de l'écran d'ouverture à 3 à 5 personnes représentatives du public cible pendant 5 secondes sans commentaire et noter leurs 3 premiers adjectifs. Comparer avec l'intention posée au brief.
4. **Test de collision sémantique (`[N1, N3]`)** : vérifier que la couleur d'identité ne se confond pas avec un état système (ex. un bordeaux d'identité voisin du rouge d'erreur exige un rouge d'alerte distinct et des icônes explicites sur les erreurs).
