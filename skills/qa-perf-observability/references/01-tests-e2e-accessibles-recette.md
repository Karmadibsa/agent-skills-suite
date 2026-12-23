# 01 — Tests Automatisés E2E Accessibles, Non-Régression & Recette QA

## 1. Principe Fondamental : Tester Comme un Utilisateur (Testing Library & WAI-ARIA) [N3]

Règle d'or : « Plus vos tests ressemblent à la façon dont votre logiciel est utilisé, plus ils vous donnent confiance. » — Kent C. Dodds

Un test de bout en bout (E2E) vérifie ce que voit l'utilisateur, pas les détails internes (noms de fonctions, structure du DOM, styles).

### Ordre de préférence des sélecteurs (Playwright / Testing Library)

Il rend les tests robustes au refactoring et vérifie l'accessibilité au passage.

- Priorité 1 — Rôles accessibles & libellés visibles (par défaut)

- Utilisation prioritaire des requêtes basées sur l'arbre d'accessibilité.

- Exemples : getByRole('button', { name: 'Enregistrer le budget' }), getByLabel('Montant'), getByText('Aucune transaction').

- Double avantage : Si le test parvient à cibler un élément via son rôle sémantique et son nom accessible, cela valide simultanément que l'élément est lisible et utilisable par les technologies d'assistance (lecteurs d'écran).

- Priorité 2 — Attributs sémantiques / placeholders / alt

- À utiliser lorsque les rôles sémantiques primaires ne suffisent pas à différencier l'élément.

- Exemples : getByPlaceholder('Ex: 50.00'), getByAltText('Logo entreprise').

- Priorité 3 — Identifiant de test explicite (data-testid)

- En dernier recours, quand un élément ne possède aucun rôle accessible, texte visible ou libellé exploitable (ex. une zone de dessin canvas, un composant graphique complexe ou une cellule spécifique de tableau dynamique).

- Exemple : getByTestId('budget-chart-canvas').

### À éviter

- Sélecteurs CSS fragiles : ne pas cibler par classes CSS (ex. locator('.btn-primary-v2') ou locator('.active-tab')). Ces classes évoluent lors des refactorings graphiques et provoquent des échecs de tests injustifiés.

- Structures DOM rigides : pas de requêtes dépendant de la hiérarchie HTML (ex. locator('div > div:nth-child(3) > span')).

- XPath absolus : pas de sélecteurs XPath basés sur la structure du document (ex. /html/body/div[2]/form/button).

## 2. Intégration de l'Audit d'Accessibilité Automatisé (axe-core) [N1 / N3]

Ajouter à chaque parcours E2E un contrôle automatique d'accessibilité.

### Mise en œuvre automatisée

Avec `@playwright/test` et `@axe-core/playwright`. Analyser les pages et les états critiques (dialogue ouvert, formulaire envoyé, erreurs affichées), pas seulement la page au chargement. Exemple à adapter :

```js
// tests/inscription.spec.js
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function graves(page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => v.id);
}

test('inscription : erreur annoncée, sans violation grave', async ({ page }) => {
  await page.goto('/inscription');
  expect(await graves(page)).toEqual([]);

  await page.getByRole('button', { name: 'Créer le compte' }).click();
  await expect(page.getByRole('alert')).toHaveText(/adresse e-mail/i);
  expect(await graves(page)).toEqual([]);
});
```

### Nuance Opérationnelle Obligatoire [N1]

Deque annonce qu'axe-core trouve en moyenne 57 % des problèmes WCAG ([dépôt](https://github.com/dequelabs/axe-core), chiffre de l'éditeur). Un rapport sans violation grave ne prouve donc pas la conformité WCAG 2.2 AA.

Compléter par une vérification au clavier (Tab, Shift+Tab, Enter, Space, Esc) et un lecteur d'écran (NVDA / VoiceOver) afin de valider :

- La visibilité permanente de l'indicateur de focus (focus-visible).

- L'ordre logique de prise de focus au travers des formulaires et structures de navigation.

- Le piège à focus (focus trap) à l'intérieur des modales et fenêtres superposées, ainsi que sa fermeture via la touche Esc.

## 3. Prévention des Tests Instables (Flaky Tests) [N4]

Un test instable fait perdre confiance dans toute la suite : le corriger en priorité.

### Anti-patterns à proscrire (DON'T)

- Attentes à durée fixe : pas de `page.waitForTimeout(3000)`, `sleep(2)` ou équivalent. Ces attentes arbitraires ralentissent inutilement l'exécution en CI et échouent inévitablement lorsque l'agent d'exécution est sous forte charge.

### Règles d'or opérationnelles (DO)

- Assertions auto-attendantes (Auto-waiting) :
Utiliser les assertions natives de Playwright qui réessayent automatiquement jusqu'à ce que la condition soit remplie ou que le timeout global soit atteint.

- Exemple 1 : await expect(page.getByRole('button', { name: 'Valider' })).toBeVisible();

- Exemple 2 : await expect(page.getByRole('alert')).toHaveText('Enregistrement réussi');

- Isolation totale des données de test :
Chaque scénario E2E est indépendant.

- Aucun test ne doit dépendre du résultat ou de l'état laissé par un test précédent.

- Chaque test prépare et nettoie son état (`afterEach`, base isolée avec données fixes, transactions ou fixtures).

- Les tests doivent pouvoir être exécutés en parallèle ou dans un ordre aléatoire sans générer d'échec.

## 4. Plan de Recette & Non-Régression Avant Livraison (ISTQB) [N4]

Le plan de recette s'appuie sur la méthodologie ISTQB pour structurer la validation fonctionnelle et technique avant le passage en production.

### Périmètre de non-régression (selon les fonctions présentes)

- Parcours nominal de bout en bout (Happy Path)

- Séquence complète d'opérations métiers : Création, Lecture, Modification, Suppression avec possibilité d'annulation (CRUD + Undo).

- Validation de la persistance effective et de la cohérence des états affichés.

- Tests négatifs et cas limites (Edge Cases)

- Saisies invalides : Validation des règles de gestion sur les formulaires (format d'email, valeurs hors bornes, caractères spéciaux).

- Fichiers hors gabarit : Tentative d'import de fichiers mal formatés ou dépassant la taille maximale autorisée.

- Robustesse de l'UI : Résistance aux doubles-clics rapides sur les boutons d'action (prévention des requêtes en double).

- Résilience réseau : Comportement de l'application en cas de déconnexion soudaine ou de latence réseau élevée (affichage de messages d'erreur gracieux).

- Validation Responsive & Multi-Écrans

- Pour une interface web, lancer les parcours critiques sur au moins deux tailles d'écran, et sur un second moteur (ex. Firefox) si le public l'utilise :

- Mobile Portrait : Viewport 375×812 (émulation d'appareil mobile).

- Desktop Standard : Viewport 1440×900.

- Vérification de l'absence de chevauchement de texte, d'éléments cliquables trop proches ou de perte d'accès aux fonctionnalités principales.

- Tests de contrats d'API

- Validation systématique des réponses JSON et des erreurs RFC 9457 par rapport au schéma OpenAPI.

- Tests de restauration de sauvegarde

- Vérification de la procédure d'importation d'un export JSON/SQLite et validation rigoureuse de l'intégrité des données restaurées.

## 5. Grille de Validation QA des Tests (7 points de contrôle)

À passer sur les tests E2E ajoutés ou modifiés.

| N° | Point de Contrôle | Critère de Validation | Conformité |
| --- | --- | --- | --- |
| 1 | Sélecteurs Accessibles | Utilisation prioritaire de getByRole, getByLabel ou getByText. Absence de sélecteurs par classe CSS ou XPath. | [ ] Validé |
| 2 | Absence de Délais Fixes | Aucun appel à waitForTimeout() ou d'attente passive sleep présent dans le code. | [ ] Validé |
| 3 | Assertions Robustes | Utilisation d'assertions auto-attendantes (expect(...).toBeVisible(), etc.). | [ ] Validé |
| 4 | Isolation des Données | Le test crée et nettoie ses propres données (état indépendant, exécutable en parallèle). | [ ] Validé |
| 5 | Couverture Accessibilité | Passage de l'audit @axe-core/playwright sans erreur bloquante sur le parcours. | [ ] Validé |
| 6 | Exécution Multi-Écrans | Test exécuté et validé sur les viewports Mobile (375×812) et Desktop (1440×900). | [ ] Validé |
| 7 | Gestion des Erreurs | Validation des cas d'erreur (saisies invalides, coupure réseau) et affichage des messages utilisateur. | [ ] Validé |

## 6. Fiabilité sur machine chargée et scripts persistés [N4, N6]

- **Attentes sur condition (`>= 10 s`), jamais délai fixe** : sur poste chargé, un serveur local peut répondre en 1 à 3 s ; mesurer sa latence avant de conclure à un bug et utiliser `expect(...).toBeVisible()` ou `waitFor` avec au moins `10 s` de marge.
- **Suites longues découpées** : si une passe complète risque de dépasser le délai d'outil, découper en lots courts ou lancer en arrière-plan, en imprimant toujours les résultats partiels au fil de l'eau.
- **Scripts de recette versionnés dans `scripts/verif/`** : ne jamais laisser les scripts Playwright/CDP sur mesure (geste tactile `Input.dispatchTouchEvent`, secousse, planche contact multi-états) dans un dossier temporaire ; les ranger dans `scripts/verif/` du dépôt pour survivre aux changements de session ou de compte.
