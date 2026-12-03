# 10 — Graphiques décisionnels : quatre recettes

Statut : référentiel Dataviz · Skill : ux-dataviz-admin. Pour une présentation (`presentation-html`) comme pour un tableau de bord. Les règles d'encodage viennent de la fiche `09` : position sur une échelle commune plutôt que longueur, angle ou surface [Cleveland & McGill 1984, N2] ; axe des barres à zéro, étiquetage direct, unité et source écrites [N4].

Principe commun : **le SVG est généré depuis les données**, par une seule fonction, jamais dessiné à la main. Ainsi le titre, le graphique, le simulateur et le plan B affichent les mêmes nombres (une seule source de vérité). Chaque chiffre porte son statut : observé, simulé ou supposé.

## 1. Cascade (waterfall) : d'où vient un écart

Usage : expliquer un résultat net par ses composantes (« +8 766 € de manque évité, −2 550 € de surplus en plus, = +6 216 € »).

Règles :

- Barres posées sur la valeur cumulée précédente ; la barre finale (le total) part de zéro et porte une couleur différente.
- Gains et pertes de deux teintes, **plus** un signe écrit (+ / −) : la couleur seule ne suffit pas [N1 WCAG 1.4.1].
- Étiquette de chaque barre au-dessus ou à côté, avec l'unité ; le total en gras.

```js
// steps : [{ label: 'Manque évité', value: 8766 }, { label: 'Surplus en plus', value: -2550 }]
function cascade(steps, { width = 1200, height = 420, unit = '€' } = {}) {
  const total = steps.reduce((s, x) => s + x.value, 0);
  const bars = [...steps.map((s, i) => ({ ...s, start: steps.slice(0, i).reduce((a, x) => a + x.value, 0) })), { label: 'Total', value: total, start: 0, total: true }];
  const max = Math.max(0, ...bars.map((b) => Math.max(b.start, b.start + b.value)));
  const min = Math.min(0, ...bars.map((b) => Math.min(b.start, b.start + b.value)));
  const y = (v) => 40 + (max - v) / (max - min) * (height - 100);
  const bw = width / bars.length * 0.6, gap = width / bars.length;
  const fmt = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('fr-FR') + ' ' + unit;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${bars.map((b) => b.label + ' ' + fmt(b.value)).join(', ')}">
    <line x1="0" x2="${width}" y1="${y(0)}" y2="${y(0)}" class="axis"/>
    ${bars.map((b, i) => {
      const top = y(Math.max(b.start, b.start + b.value)), h = Math.abs(y(b.start) - y(b.start + b.value));
      const cls = b.total ? 'bar-total' : b.value >= 0 ? 'bar-gain' : 'bar-loss';
      return `<rect class="${cls}" x="${i * gap + (gap - bw) / 2}" y="${top}" width="${bw}" height="${Math.max(h, 2)}"/>
        <text class="val" x="${i * gap + gap / 2}" y="${top - 12}" text-anchor="middle">${fmt(b.value)}</text>
        <text class="lab" x="${i * gap + gap / 2}" y="${height - 16}" text-anchor="middle">${b.label}</text>`;
    }).join('')}
  </svg>`;
}
```

## 2. Barres de fourchette : bas, central, haut

Usage : présenter une estimation incertaine (« entre 74 et 128 k€, scénario central 97 k€ »), et comparer plusieurs options sur un **axe commun qui part de zéro**.

Règles :

- Un segment horizontal de la borne basse à la borne haute, un repère net pour le scénario central, la valeur centrale écrite.
- Toutes les options sur la même échelle : c'est la position relative qui se lit.
- Dire d'où viennent les bornes (« hypothèses de marge 20 % et 30 % »).

```js
// rows : [{ label: 'Statu quo', low: 74000, mid: 96956, high: 128000 }, …]
function ranges(rows, { width = 1400, rowH = 72, max = Math.max(...rows.map((r) => r.high)) } = {}) {
  const x = (v) => 320 + v / max * (width - 420);
  return `<svg viewBox="0 0 ${width} ${rows.length * rowH + 40}" role="img" aria-label="${rows.map((r) => `${r.label} : de ${r.low} à ${r.high}, central ${r.mid}`).join(' ; ')}">
    <line class="axis" x1="${x(0)}" x2="${x(0)}" y1="0" y2="${rows.length * rowH}"/>
    ${rows.map((r, i) => { const cy = i * rowH + rowH / 2; return `
      <text class="lab" x="0" y="${cy + 10}">${r.label}</text>
      <line class="range" x1="${x(r.low)}" x2="${x(r.high)}" y1="${cy}" y2="${cy}"/>
      <rect class="mid" x="${x(r.mid) - 4}" y="${cy - 18}" width="8" height="36"/>
      <text class="val" x="${x(r.high) + 16}" y="${cy + 10}">${r.mid.toLocaleString('fr-FR')}</text>`; }).join('')}
  </svg>`;
}
```

## 3. Droite de sensibilité et point de bascule

Usage : montrer à partir de quelle valeur d'un paramètre une option devient meilleure (« la règle 4 semaines gagne tant que la marge dépasse 7,3 % »).

Règles :

- Axe horizontal : le paramètre, avec son unité ; axe vertical : l'écart entre options, **zéro bien visible**.
- Le point de bascule est **calculé** (racine de l'écart), pas lu à l'œil ; il est marqué et écrit avec sa valeur.
- La plage étudiée ou réaliste est grisée ; on ne prolonge pas la droite au-delà de ce que le modèle couvre.

```js
// gap(p) : écart entre deux options pour une valeur p du paramètre (même fonction que le simulateur)
function breakEven(gap, lo, hi, eps = 1e-6) { // dichotomie : suppose un seul changement de signe sur [lo, hi]
  let a = lo, b = hi;
  if (Math.sign(gap(a)) === Math.sign(gap(b))) return null; // pas de bascule dans la plage : le dire
  while (b - a > eps) { const m = (a + b) / 2; Math.sign(gap(m)) === Math.sign(gap(a)) ? (a = m) : (b = m); }
  return (a + b) / 2;
}
```

## 4. Série datée avec rupture d'axe

Usage : comparer des valeurs très inégales sur une frise datée (des coefficients, des volumes avant et après un changement).

Règles :

- Une rupture d'axe se **voit** : deux traits obliques sur l'axe et un espace, jamais une échelle qui saute en silence [N4].
- Préférer d'abord deux petits graphiques côte à côte à la même échelle de temps ; la rupture n'est qu'un dernier recours.
- Les dates sont placées proportionnellement au temps (une frise n'est jamais une courbe montante décorative).

## 5. Critères de recette

| Critère | Méthode |
| --- | --- |
| Le SVG est produit par une fonction à partir des données, pas dessiné à la main | Lecture du code |
| Les nombres du titre, du graphique et du simulateur sont identiques | Rejouer les scénarios bas, central, haut |
| Axe à zéro pour les barres, unité et source écrites, statut du chiffre indiqué | Inspection |
| Le point de bascule est calculé ; sans bascule dans la plage, c'est écrit | Test avec une plage sans changement de signe |
| Couleur jamais seule porteuse de sens (signe, libellé) | Lecture en niveaux de gris |
| `aria-label` du SVG résume les valeurs | Lecture de l'arbre d'accessibilité |

## 6. Source

- Cleveland, W. S. & McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. *JASA*, 79(387), 531–554.
