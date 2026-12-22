#!/usr/bin/env node
/**
 * slop_check.mjs — détecteur de signatures « interface générée par IA » (skill ux-ui-design, fiches 14 et 15).
 *
 * Ouvre une page à 1280, 1440 et 1920 px (plus une passe en thème sombre à 1440 px) et signale :
 * largeur utilisée trop faible hors page de lecture, colonne centrée étroite, longueur de ligne,
 * cartes imbriquées ou partout, grilles de cartes identiques (icône en pastille), hero centré + 3 cartes, dégradés, halos, lueurs,
 * page interchangeable, premier écran surchargé, chasse fixe hors code, verre dépoli, titres en dégradé, emoji en icônes, police système par défaut, contrastes faibles
 * (dont gris sur gris), kickers au-dessus des titres, pilules et ombres partout, débordement horizontal.
 *
 * Prérequis : Node 18+ et Playwright (`npm i -D playwright`). Utilise Chrome installé (channel « chrome »)
 * s'il existe, sinon le Chromium de Playwright (`npx playwright install chromium`).
 *
 * Usage :
 *   node slop_check.mjs page.html [autre.html | https://…] [options]
 *     --type auto|vitrine|produit|outil|dashboard|lecture|formulaire   (défaut : auto)
 *     --widths 1280,1440,1920      largeurs testées
 *     --no-dark                    pas de passe en thème sombre
 *     --mobile                     ajoute 390 px (débordement et longueur de ligne seulement)
 *     --json rapport.json          écrit le rapport complet en JSON
 *     --shots dossier              captures pleine page par largeur
 *     --allow-gradients            dégradés et lueurs définis par la charte (rétrograde en « à vérifier »)
 *
 * Le type de page peut aussi être déclaré dans la page : <meta name="slop-check:type" content="outil">.
 * Code de sortie : 1 si au moins un signal « fort », 0 sinon, 2 en cas d'erreur d'usage.
 *
 * Les seuils sont des repères [N5]/[N6] calibrés sur les gabarits de assets/gabarits/ : un signal
 * « fort » est un défaut à corriger ou à justifier par écrit, « à vérifier » demande un regard humain.
 */
import { chromium } from 'playwright';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : def; };
const flag = name => argv.includes(name);
const valued = new Set(['--type', '--widths', '--json', '--shots']);
const targets = argv.filter((a, i) => !a.startsWith('--') && !valued.has(argv[i - 1]));
if (!targets.length) {
  console.error('Usage : node slop_check.mjs page.html [autre.html|URL] [--type auto|vitrine|produit|outil|dashboard|lecture|formulaire] [--widths 1280,1440,1920] [--no-dark] [--mobile] [--json f.json] [--shots dossier] [--allow-gradients]');
  process.exit(2);
}
const TYPES = ['auto', 'vitrine', 'produit', 'outil', 'dashboard', 'lecture', 'formulaire'];
const forcedType = opt('--type', 'auto');
if (!TYPES.includes(forcedType)) { console.error(`Type inconnu : ${forcedType}`); process.exit(2); }
const widths = opt('--widths', '1280,1440,1920').split(',').map(Number).filter(Boolean);
const shotsDir = opt('--shots');
const jsonOut = opt('--json');
const allowGradients = flag('--allow-gradients');

// Part minimale de la largeur occupée par le contenu, par type et par largeur (fiche 14 §3).
const MIN_SPAN = {
  vitrine: { 1280: 0.80, 1440: 0.75, 1920: 0.65 },
  produit: { 1280: 0.80, 1440: 0.75, 1920: 0.65 },
  outil: { 1280: 0.90, 1440: 0.90, 1920: 0.88 },
  dashboard: { 1280: 0.90, 1440: 0.90, 1920: 0.88 },
};
const MIN_COLS = { vitrine: 2, produit: 2, outil: 3, dashboard: 2 }; // à 1440 px et plus
const minCols = (type, w) => (type === 'dashboard' && w >= 1680 ? 3 : MIN_COLS[type]);
const READING = new Set(['lecture', 'formulaire']);
const spanFor = (type, w) => {
  const t = MIN_SPAN[type]; if (!t) return null;
  const keys = Object.keys(t).map(Number).sort((a, b) => a - b);
  let k = keys[0]; for (const x of keys) if (w >= x) k = x;
  return t[k];
};

/* ------------------------------------------------------------------ */
/* Mesures dans la page (exécuté dans le navigateur)                   */
/* ------------------------------------------------------------------ */
function measure() {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const sy = window.scrollY;
  const out = { vw, vh };
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgbaCache = new Map();
  const rgba = c => {
    if (rgbaCache.has(c)) return rgbaCache.get(c);
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = 'rgba(0,0,0,0)'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data; const v = [d[0], d[1], d[2], d[3] / 255];
    rgbaCache.set(c, v); return v;
  };
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l]; const d = mx - mn; const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); let h; if (mx === r) h = (g - b) / d + (g < b ? 6 : 0); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; return [h * 60, s, l]; };
  const csCache = new Map();
  const cs = el => { let c = csCache.get(el); if (!c) { c = getComputedStyle(el); csCache.set(el, c); } return c; };
  const visible = el => { const s = cs(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const desc = el => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); const t = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40); return t ? `${s} « ${t} »` : s; };
  const chromeCache = new Map();
  const isChrome = el => { // en-tête et pied de site, éléments fixes : hors mesure de largeur
    if (chromeCache.has(el)) return chromeCache.get(el);
    let v = false;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const s = cs(e);
      if (s.position === 'fixed') { v = true; break; }
      if (e.matches('header,footer,[role=banner],[role=contentinfo]') && !e.parentElement.closest('main,article,section,[role=main]')) { v = true; break; }
    }
    chromeCache.set(el, v); return v;
  };
  const opacityChain = el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +cs(e).opacity; return o; };
  const effectiveBg = el => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const s = cs(e);
      if (s.backgroundImage && s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; }
    }
    let base = [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) { const [r, g, b, a] = layers[i]; base = [r * a + base[0] * (1 - a), g * a + base[1] * (1 - a), b * a + base[2] * (1 - a)]; }
    return base;
  };

  /* --- texte : contraste, emoji, longueur de ligne, encre --- */
  const items = []; // rectangles de contenu (coordonnées document)
  const addRect = (r, el) => { if (r.width < 2 || r.height < 2) return; if (r.right < 0 || r.left > vw) return; items.push({ l: Math.max(0, r.left), r: Math.min(vw, r.right), t: r.top + sy, b: r.bottom + sy, el }); };
  const emojiRe = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
  const textParents = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest('script,style,noscript,template,svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const emojis = [];
  const range = document.createRange();
  for (let n; (n = walker.nextNode());) {
    const p = n.parentElement;
    if (!visible(p)) continue;
    range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) continue;
    if (!isChrome(p)) addRect(r, p);
    if (!textParents.has(p)) textParents.set(p, 0);
    textParents.set(p, textParents.get(p) + n.nodeValue.trim().length);
    const m = n.nodeValue.match(emojiRe);
    if (m) {
      const ui = p.closest('button,a,nav,li,h1,h2,h3,h4,h5,h6,label,summary,th,dt,[role=button],[role=tab],[role=menuitem],[role=link]');
      const lead = /^\s*(\p{Emoji_Presentation}|\p{Extended_Pictographic}️)/u.test(n.nodeValue);
      emojis.push({ ui: !!ui || lead, where: desc(ui || p), char: m[0] });
    }
  }
  out.emojis = emojis;

  const contrast = { checked: 0, failing: [], grayOnGray: 0, unmeasurable: 0 };
  for (const [el] of textParents) {
    const s = cs(el);
    if (el.closest('[aria-hidden=true]') || el.matches('button:disabled,[aria-disabled=true]')) continue;
    const bg = effectiveBg(el);
    if (!bg) { contrast.unmeasurable++; continue; }
    const c = rgba(s.color); const a = c[3] * opacityChain(el);
    const fg = [c[0] * a + bg[0] * (1 - a), c[1] * a + bg[1] * (1 - a), c[2] * a + bg[2] * (1 - a)];
    const fs = parseFloat(s.fontSize), fw = +s.fontWeight || 400;
    const large = fs >= 24 || (fs >= 18.66 && fw >= 700);
    const need = large ? 3 : 4.5; const rr = ratio(fg, bg);
    contrast.checked++;
    if (rr < need - 0.01) {
      const gray = hsl(fg)[1] < 0.15 && hsl(bg)[1] < 0.15;
      if (gray) contrast.grayOnGray++;
      contrast.failing.push({ el: desc(el), ratio: +rr.toFixed(2), need, gray });
    }
  }
  out.contrast = contrast;

  const lines = [];
  for (const el of document.querySelectorAll('p,li,dd,blockquote,figcaption,td')) {
    if (!visible(el) || isChrome(el)) continue;
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (txt.length < 160) continue;
    range.selectNodeContents(el);
    const tops = new Set([...range.getClientRects()].filter(r => r.width > 2).map(r => Math.round(r.top / 4)));
    if (tops.size < 2) continue;
    lines.push({ cpl: Math.round(txt.length / tops.size), el: desc(el) });
  }
  out.lineLengths = lines;

  /* --- mot coupé en plein mot dans un titre d'affichage (S30) --- */
  const brokenHeadingWords = [];
  const hwRange = document.createRange();
  for (const h of document.querySelectorAll('h1,h2,h3')) {
    if (!visible(h)) continue;
    const hw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    for (let n; (n = hw.nextNode());) {
      for (const m of n.nodeValue.matchAll(/[A-Za-zÀ-ÖØ-öø-ÿ]{4,}/g)) {
        hwRange.setStart(n, m.index);
        hwRange.setEnd(n, m.index + m[0].length);
        const tops = new Set([...hwRange.getClientRects()].filter(r => r.width > 1 && r.height > 1).map(r => Math.round(r.top / 4)));
        if (tops.size > 1) { brokenHeadingWords.push({ el: desc(h), word: m[0] }); break; }
      }
    }
  }
  out.brokenHeadingWords = brokenHeadingWords;

  /* --- remplacés et surfaces : encre de mise en page --- */
  for (const el of document.querySelectorAll('img,svg,video,canvas,iframe,picture,input,select,textarea,button,table,[role=img]')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    if (!visible(el) || isChrome(el)) continue;
    addRect(el.getBoundingClientRect(), el);
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (isChrome(el)) continue;
    const s = cs(el);
    const hasBg = rgba(s.backgroundColor)[3] > 0.05 || s.backgroundImage !== 'none';
    const hasBorder = parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0 && rgba(s.borderLeftColor)[3] > 0.05;
    const hasShadow = s.boxShadow && s.boxShadow !== 'none';
    const isAbsBlock = s.position === 'absolute' && s.pointerEvents !== 'none';
    if (!hasBg && !hasBorder && !hasShadow && !isAbsBlock) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.width >= vw * 0.98) continue;
    if (!visible(el)) continue;
    addRect(r, el);
  }

  /* --- bandes horizontales : part de largeur, marges, colonnes --- */
  const H = 160; const bands = new Map();
  for (const it of items) for (let k = Math.floor(it.t / H); k <= Math.floor((it.b - 1) / H); k++) { if (!bands.has(k)) bands.set(k, []); bands.get(k).push(it); }
  const bandStats = [];
  for (const [k, arr] of [...bands].sort((a, b) => a[0] - b[0])) {
    const l = Math.min(...arr.map(i => i.l)), r = Math.max(...arr.map(i => i.r));
    const iv = arr.map(i => [i.l, i.r]).sort((a, b) => a[0] - b[0]);
    let cols = 0, end = -Infinity;
    for (const [a, b] of iv) { if (a > end + 8) { cols++; end = b; } else end = Math.max(end, b); }
    bandStats.push({ k, l, r, span: (r - l) / vw, ml: l, mr: vw - r, cols });
  }
  out.bands = bandStats;

  /* --- police réellement rendue --- */
  const GENERIC = /^(system-ui|-apple-system|blinkmacsystemfont|segoe ui.*|roboto|helvetica neue|helvetica|arial|inter|ui-sans-serif|sans-serif|serif|ui-serif|times new roman|times)$/i;
  const fc = document.createElement('canvas').getContext('2d');
  const width = f => { fc.font = `72px ${f}`; return fc.measureText('mmmmmmmmmmlli WQ@#0123 Ægy').width; };
  const rendered = stack => {
    for (const raw of stack.split(',')) {
      const fam = raw.trim().replace(/^["']|["']$/g, '');
      if (/^(serif|sans-serif|monospace|system-ui|ui-sans-serif|ui-serif|cursive|fantasy|-apple-system)$/i.test(fam)) return fam;
      if (['monospace', 'serif', 'sans-serif'].some(b => width(`"${fam}", ${b}`) !== width(b))) return fam;
    }
    return 'inconnue';
  };
  const fonts = {};
  for (const [role, sel] of [['texte', 'main p, article p, p'], ['titre', 'h1'], ['sous-titre', 'h2'], ['bouton', 'button, a[class*=btn], a[class*=button]']]) {
    const el = [...document.querySelectorAll(sel)].find(visible);
    if (!el) continue;
    const fam = rendered(cs(el).fontFamily);
    fonts[role] = { fam, generic: GENERIC.test(fam) };
  }
  out.fonts = fonts;

  /* --- dégradés, halos, lueurs, verre --- */
  const deco = { gradientText: [], halos: [], glows: [], glass: 0, gradients: [], violet: 0, shadows: 0, surfaces: 0 };
  const colorsIn = str => (str.match(/(rgba?|oklch|oklab|hsla?|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi) || []).map(rgba);
  const isViolet = c => { const [h, s, l] = hsl(c); return c[3] > 0.05 && h >= 245 && h <= 300 && s >= 0.3 && l > 0.15 && l < 0.85; };
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el)) continue;
    const s = cs(el); const r = el.getBoundingClientRect(); const area = r.width * r.height / (vw * vh);
    const hasText = (el.textContent || '').trim().length > 0;
    for (const pseudo of [null, '::before', '::after']) {
      const ps = pseudo ? getComputedStyle(el, pseudo) : s;
      if (pseudo && (ps.content === 'none' || ps.content === 'normal')) continue;
      const bi = ps.backgroundImage || '';
      if (bi.includes('gradient(')) {
        const clipText = ps.backgroundClip === 'text' || ps.webkitBackgroundClip === 'text';
        const cols = colorsIn(bi); const vio = cols.some(isViolet);
        if (vio) deco.violet++;
        if (clipText) deco.gradientText.push(desc(el));
        else if (bi.includes('radial-gradient')) {
          const tileSizes = (ps.backgroundSize || '').match(/(\d+(?:\.\d+)?)px/g) || [];
          const isDotGrid = ps.backgroundRepeat !== 'no-repeat' && tileSizes.length > 0 && tileSizes.every(sz => parseFloat(sz) <= 80);
          if (!isDotGrid && (pseudo || !hasText || area > 0.25)) deco.halos.push(desc(el) + (pseudo || ''));
        }
        else if (!/repeating-|url\(/.test(bi) && cols.length >= 2) {
          const distinct = cols.filter(c => c[3] > 0.05).map(c => hsl(c)).filter(h => h[1] > 0.2);
          if (distinct.length >= 1) deco.gradients.push(desc(el) + (pseudo || ''));
        }
      }
      const blur = (ps.filter || '').match(/blur\((\d+(?:\.\d+)?)px\)/);
      if (blur && +blur[1] >= 24 && (pseudo || !hasText)) deco.halos.push(desc(el) + (pseudo || '') + ` (flou ${blur[1]} px)`);
    }
    if ((s.backdropFilter || s.webkitBackdropFilter || 'none').includes('blur')) deco.glass++;
    if (s.boxShadow && s.boxShadow !== 'none') {
      const parts = s.boxShadow.split(/,(?![^()]*\))/);
      let soft = false;
      for (const p of parts) {
        const col = colorsIn(p)[0]; const nums = p.replace(/(rgba?|oklch|oklab|hsla?|lab|lch|color)\([^()]*\)/g, '').match(/-?\d+(\.\d+)?px/g) || [];
        const bl = nums[2] ? parseFloat(nums[2]) : 0;
        if (bl >= 6) soft = true;
        if (col && bl >= 24 && hsl(col)[1] >= 0.35 && hsl(col)[2] >= 0.25 && col[3] >= 0.2 && !p.includes('inset')) deco.glows.push(desc(el));
      }
      if (soft && !['fixed', 'sticky'].includes(s.position) && !el.matches('dialog,[role=dialog],[role=menu],[popover]')) deco.shadows++;
    }
    const hasBg = rgba(s.backgroundColor)[3] > 0.05; const hasBorder = parseFloat(s.borderTopWidth) > 0;
    if ((hasBg || hasBorder) && r.width >= 120 && r.height >= 60 && r.width < vw * 0.98) deco.surfaces++;
  }
  out.deco = deco;

  /* --- blocs encadrés (S18) : combien, l'un dans l'autre, et quelle part du texte ils enferment --- */
  const cards = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('[draggable=true],svg,table,pre,dialog,[role=dialog],[role=menu],[popover]') || el.matches('html,main,button,input,select,textarea,img,video,canvas,iframe,picture,fieldset,summary')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 160 || r.height < 72 || (r.left < 4 && r.right > vw - 4) || r.height > vh * 2.5) continue; // bord à bord : une bande, pas une carte
    if (!visible(el) || isChrome(el) || (el.textContent || '').trim().length < 12) continue;
    const s = cs(el);
    const border = ['Top', 'Right', 'Bottom', 'Left'].every(k => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && rgba(s[`border${k}Color`])[3] > 0.05);
    const shadow = s.boxShadow !== 'none' && !/inset/.test(s.boxShadow) && colorsIn(s.boxShadow).some(c => c[3] > 0.02);
    let filled = false;
    if (rgba(s.backgroundColor)[3] > 0.03 && el.parentElement) {
      const [own, under] = [effectiveBg(el), effectiveBg(el.parentElement)];
      filled = !!own && !!under && ratio(own, under) >= 1.03;
    }
    if (!border && !shadow && !filled) continue;
    const outer = cards.find(c => c.el.contains(el) && Math.abs(c.r.width - r.width) < 12 && Math.abs(c.r.height - r.height) < 12);
    if (!outer) cards.push({ el, r }); // deux calques superposés forment une seule carte
  }
  const cardSet = new Set(cards.map(c => c.el));
  const parentCard = el => { for (let e = el.parentElement; e; e = e.parentElement) if (cardSet.has(e)) return e; return null; };
  const nested = cards.filter(c => parentCard(c.el));
  let textAll = 0, textIn = 0;
  for (const [el, n] of textParents) { if (isChrome(el)) continue; textAll += n; if (cardSet.has(el) || parentCard(el)) textIn += n; }
  out.cards = { n: cards.length, nested: nested.length, share: textAll ? textIn / textAll : 0, ex: cards.slice(0, 2).map(c => desc(c.el)), nestedEx: nested.slice(0, 2).map(c => `${desc(c.el)} dans ${desc(parentCard(c.el))}`) };

  /* --- grilles de cartes identiques, hero centré + 3 cartes --- */
  const grids = [];
  const sig = el => el.tagName + '|' + [...el.children].map(c => c.tagName).join(',');
  for (const parent of document.body.querySelectorAll('*')) {
    if (parent.tagName === 'OL') continue; // liste ordonnée = vraie séquence d'étapes, pas une grille décorative
    const kids = [...parent.children].filter(visible);
    if (kids.length < 3) continue;
    const groups = new Map();
    for (const k of kids) { const g = sig(k); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(k); }
    for (const [, g] of groups) {
      if (g.length < 3) continue;
      const rects = g.map(k => k.getBoundingClientRect());
      const w0 = rects[0].width; if (w0 < 120 || w0 > vw * 0.6) continue;
      if (!rects.every(r => Math.abs(r.width - w0) / w0 < 0.04)) continue;
      const rows = new Set(rects.map(r => Math.round(r.top / 8))).size;
      if (rows >= g.length) continue; // empilés : liste, pas grille
      const withHeading = g.filter(k => k.querySelector('h2,h3,h4,h5,h6,strong,b')).length;
      if (withHeading < g.length) continue;
      const tiles = g.filter(k => {
        const h = k.querySelector('h2,h3,h4,h5,h6,strong,b');
        const cand = [...k.querySelectorAll('svg,img,span,div,i')].find(e => (e.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING) && !e.contains(h));
        if (!cand) return false;
        const r = cand.getBoundingClientRect();
        if (r.width < 16 || r.width > 96 || Math.abs(r.width - r.height) > 8) return false;
        const st = cs(cand); const tag = cand.tagName.toLowerCase();
        const txt = (cand.textContent || '').trim();
        const emoji = emojiRe.test(txt);
        // une pastille qui porte un numéro d'étape ou un code (« 1 », « N1 ») n'est pas une icône décorative
        if (txt && !emoji) return false;
        const tinted = rgba(st.backgroundColor)[3] > 0.05 || st.backgroundImage !== 'none';
        return tinted || emoji || ((tag === 'svg' || tag === 'i') && r.width <= 64);
      }).length;
      const media = g.filter(k => k.querySelector('img,picture,video') && [...k.querySelectorAll('img,picture,video')].some(m => m.getBoundingClientRect().width > w0 * 0.6)).length;
      const price = g.filter(k => /(\d[\d\s.,]*\s?(€|\$|£)|(€|\$|£)\s?\d)/.test(k.textContent)).length;
      grids.push({ el: desc(parent), n: g.length, tiles, media, price, top: rects[0].top + sy, kind: price >= g.length ? 'tarifs' : media >= g.length ? 'médias' : tiles >= Math.ceil(g.length * 0.66) ? 'icônes' : 'texte' });
    }
  }
  // garder la grille la plus externe d'une même zone
  out.grids = grids.filter((g, i) => !grids.some((o, j) => j !== i && o.el !== g.el && Math.abs(o.top - g.top) < 4 && o.n === g.n && j < i));
  const h1 = [...document.querySelectorAll('h1')].find(visible);
  out.heroCentered = !!h1 && cs(h1).textAlign === 'center' && h1.getBoundingClientRect().top + sy < vh * 1.2;
  out.firstGridTop = out.grids.length ? Math.min(...out.grids.map(g => g.top)) : null;

  /* --- chasse fixe hors code (S22), titres en deux tons, trame de fond, fond sombre par défaut (S34) --- */
  const monoCache = new Map();
  const isMono = stack => {
    if (!monoCache.has(stack)) { fc.font = `72px ${stack}`; monoCache.set(stack, Math.abs(fc.measureText('iiiiii').width - fc.measureText('MMMMMM').width) < 1); }
    return monoCache.get(stack);
  };
  const monoLabels = [];
  for (const [el] of textParents) {
    if (el.closest('code,pre,kbd,samp,textarea,input') || !/\p{L}{2}/u.test(el.textContent)) continue;
    if (isMono(cs(el).fontFamily)) monoLabels.push(desc(el));
  }
  out.monoLabels = monoLabels;
  const titles = [...document.querySelectorAll('h1,h2')].filter(visible);
  const twoTone = titles.filter(h => {
    const tones = new Set([...textParents.keys()].filter(e => h.contains(e) && !e.closest('a')).map(e => rgba(cs(e).color).slice(0, 3).join()));
    return tones.size > 1;
  });
  out.twoTone = { n: twoTone.length, heads: titles.length, ex: twoTone.slice(0, 2).map(desc) };
  out.gridBackdrop = [...document.body.querySelectorAll('*')].filter(e => {
    const s = cs(e); const r = e.getBoundingClientRect();
    const tile = (s.backgroundSize || '').match(/^(\d+(?:\.\d+)?)px/);
    return visible(e) && (s.backgroundImage.match(/linear-gradient/g) || []).length >= 2 && tile && +tile[1] >= 12 && +tile[1] <= 120 && r.width * r.height > 0.25 * vw * vh;
  }).map(desc);
  const rootBg = [document.body, document.documentElement].map(e => rgba(cs(e).backgroundColor)).find(c => c[3] > 0.5);
  out.darkPage = !!rootBg && lum(rootBg) < 0.03;

  /* --- charge du premier écran (S35) : ce qui se dispute le regard avant tout défilement --- */
  const inFirst = r => r.top + sy < vh && r.bottom + sy > 0 && r.left < vw && r.right > 0;
  let words = 0;
  for (const [el] of textParents) {
    if (isChrome(el)) continue;
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
      range.selectNodeContents(n); const r = range.getBoundingClientRect();
      if (r.width > 1 && r.top + sy < vh * 0.97 && inFirst(r)) words += (n.nodeValue.match(/[\p{L}\p{N}]+/gu) || []).length;
    }
  }
  const controls = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab]')]
    .filter(e => visible(e) && !isChrome(e) && !e.closest('nav,[inert]') && inFirst(e.getBoundingClientRect()));
  out.firstScreen = { words, controls: controls.length };

  /* --- kickers, pilules, sections identiques --- */
  let kickers = 0; const kickerEx = [];
  const heads = [...document.querySelectorAll('h1,h2')].filter(visible);
  for (const h of heads) {
    let prev = h.previousElementSibling;
    if (!prev && h.parentElement) prev = h.parentElement.previousElementSibling;
    if (!prev || !visible(prev)) continue;
    const t = (prev.textContent || '').trim();
    if (!t || t.length > 70 || prev.querySelector('h1,h2,h3,img,svg,button,input')) continue;
    const s = cs(prev); const upper = s.textTransform === 'uppercase' || (t === t.toUpperCase() && /[A-ZÀ-Ý]{3}/.test(t));
    const small = parseFloat(s.fontSize) <= 17 && parseFloat(s.fontSize) <= 0.6 * parseFloat(cs(h).fontSize);
    // sans capitales, un sur-titre se reconnaît à sa chasse fixe, à son numéro ([01], 02 /) ou à sa couleur propre
    const marked = small && (isMono(s.fontFamily) || /^\W?\d{1,2}\b\W/.test(t) || (+s.fontWeight >= 600 && s.color !== cs(h).color));
    if ((t.length <= 40 && upper && (parseFloat(s.letterSpacing) > 0.4 || parseFloat(s.fontSize) <= 14)) || marked) { kickers++; if (kickerEx.length < 3) kickerEx.push(t); }
  }
  out.kickers = { n: kickers, heads: heads.length, ex: kickerEx };
  let pills = 0;
  for (const el of document.body.querySelectorAll('span,a,div,li,small,em,strong,p,button')) {
    const r = el.getBoundingClientRect(); if (r.height < 14 || r.height > 36 || r.width > 220) continue;
    const s = cs(el); const rad = parseFloat(s.borderTopLeftRadius) || 0;
    if (rad < r.height / 2 - 1) continue;
    if (!(rgba(s.backgroundColor)[3] > 0.05 || parseFloat(s.borderTopWidth) > 0)) continue;
    if (!(el.textContent || '').trim() || !visible(el)) continue;
    pills++;
  }
  out.pills = pills;
  const main = document.querySelector('main') || document.body;
  const secs = [...main.children].filter(e => visible(e) && e.getBoundingClientRect().height > 120);
  const secSig = e => { const s = cs(e); return [e.tagName, s.textAlign, s.display, s.gridTemplateColumns.split(' ').length, ...[...e.children].map(c => c.tagName + ':' + cs(c).display + ':' + c.children.length)].join('|'); };
  let run = 1, maxRun = 1;
  for (let i = 1; i < secs.length; i++) { if (secSig(secs[i]) === secSig(secs[i - 1])) { run++; maxRun = Math.max(maxRun, run); } else run = 1; }
  out.sameSections = { maxRun, total: secs.length };

  /* --- débordement horizontal --- */
  const sw = document.documentElement.scrollWidth;
  out.overflow = { sw, cw: vw, offenders: [] };
  if (sw > vw + 1) {
    for (const el of document.body.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.right > vw + 1 && visible(el)) { out.overflow.offenders.push(`${desc(el)} (droite ${Math.round(r.right)} px)`); if (out.overflow.offenders.length >= 3) break; } }
  }

  /* --- indices pour deviner le type de page --- */
  const pText = [...document.querySelectorAll('p')].filter(visible).reduce((n, p) => n + p.textContent.trim().length, 0);
  const allText = (document.body.innerText || '').length;
  const vnav = [...document.querySelectorAll('nav,aside,[role=navigation]')].some(n => { const r = n.getBoundingClientRect(); return visible(n) && r.height > vh * 0.6 && r.width < 340 && r.left < 40; });
  const rowsCount = [...document.querySelectorAll('table')].filter(visible).reduce((n, t) => n + t.rows.length, 0) + document.querySelectorAll('[role=row]').length;
  const charts = [...document.querySelectorAll('svg,canvas')].filter(e => visible(e) && e.getBoundingClientRect().width > 200).length;
  const inputs = [...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(visible).length;
  const bigArticle = [...document.querySelectorAll('article,[role=article]')].some(a => visible(a) && (a.innerText || '').length > allText * 0.5);
  out.hints = { declared: document.querySelector('meta[name="slop-check:type"]')?.content || null, article: bigArticle, pShare: allText ? pText / allText : 0, pText, vnav, rowsCount, charts, inputs, buy: /ajouter au panier|add to cart|acheter|commander/i.test(document.body.innerText) };
  return out;
}

/* ------------------------------------------------------------------ */
/* Interprétation                                                      */
/* ------------------------------------------------------------------ */
const median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const pct = x => `${Math.round(x * 100)} %`;

function guessType(h) {
  if (h.declared && TYPES.includes(h.declared)) return [h.declared, 'déclaré dans la page'];
  if (h.charts >= 2 && h.rowsCount >= 5) return ['dashboard', 'deviné : graphiques + tableau'];
  if (h.vnav && (h.rowsCount >= 8 || h.inputs >= 3)) return ['outil', 'deviné : navigation latérale + liste'];
  if (h.inputs >= 4 && h.pText < 1500) return ['formulaire', 'deviné : formulaire'];
  if (h.article && h.pShare > 0.55 && h.pText > 2500) return ['lecture', 'deviné : article long'];
  if (h.buy) return ['produit', 'deviné : achat'];
  return ['vitrine', 'deviné (par défaut)'];
}

// Une carte se défend ; une page où presque tout le texte est encadré n'a plus de hiérarchie (S18).
function cardSignals(m, add) {
  const c = m.cards;
  if (c.nested) add(c.nested >= 3 ? 'fort' : 'à vérifier', 'cartes-imbriquees', `${c.nested} carte(s) dans une autre carte : ${c.nestedEx.join(' ; ')}. Garder un seul cadre, séparer l'intérieur par l'espace ou un filet.`, '15 S18');
  if (c.n >= 5 && c.share >= 0.6) add(c.n >= 8 && c.share >= 0.75 ? 'fort' : 'à vérifier', 'cartes', `${c.n} blocs encadrés, qui enferment ${pct(c.share)} du texte (ex. ${c.ex.join(' ; ')}). Pour chacun : que perd-on sans le cadre ? Rien : l'enlever (fiche 07 §6).`, '15 S18');
}

function analyse(type, w, m, pass) {
  const F = [];
  const add = (sev, id, msg, fiche) => F.push({ sev, id, w, pass, msg, fiche });
  const contentBands = m.bands.filter(b => b.span > 0.05);
  const spans = contentBands.map(b => b.span);
  const span = median(spans);
  const ml = median(contentBands.map(b => b.ml)), mr = median(contentBands.map(b => b.mr));
  const maxCols = Math.max(0, ...contentBands.map(b => b.cols));
  const narrowCentered = contentBands.filter(b => b.span <= 0.6 && Math.abs(b.ml - b.mr) <= 0.08 * m.vw && b.ml >= 0.15 * m.vw).length;
  const ncShare = contentBands.length ? narrowCentered / contentBands.length : 0;
  const layout = { span, ml: Math.round(ml), mr: Math.round(mr), maxCols, ncShare };
  if (pass === 'mobile') {
    cardSignals(m, add);
    if (m.overflow.sw > m.overflow.cw + 1) add('fort', 'debordement', `Défilement horizontal : page de ${m.overflow.sw} px pour ${m.overflow.cw} px. ${m.overflow.offenders.join(' ; ')}`, '14 §6');
    if (m.brokenHeadingWords?.length) add('fort', 'mot-coupe-titre', `Mot coupé en plein mot dans un titre : ${m.brokenHeadingWords.slice(0, 2).map(x => `« ${x.word} » (${x.el})`).join(' ; ')}.`, '15 S30');
    return { F, layout };
  }
  if (pass === 'light') {
    const min = spanFor(type, w);
    if (min != null && span < min) add('fort', 'largeur', `Contenu sur ${pct(span)} de la largeur (attendu ≥ ${pct(min)} pour « ${type} »), marges ${layout.ml}/${layout.mr} px.`, '14 §3');
    if (!READING.has(type) && ncShare > 0.5) add('fort', 'colonne-etroite', `Colonne centrée étroite sur ${pct(ncShare)} de la hauteur de page (≤ 60 % de largeur, marges égales).`, '14 §2');
    if (READING.has(type) && w >= 1440 && span < 0.45) add('à vérifier', 'marges-vides', `Page de lecture sur ${pct(span)} de la largeur : sommaire, notes ou figures débordantes peuvent occuper les marges.`, '14 §4');
    if (!READING.has(type) && w >= 1440 && MIN_COLS[type] && maxCols < minCols(type, w)) add('à vérifier', 'colonnes', `Au plus ${maxCols} colonne(s) côte à côte à ${w} px (repère ≥ ${minCols(type, w)} pour « ${type} »).`, '14 §3');
    if (m.brokenHeadingWords?.length) add('fort', 'mot-coupe-titre', `Mot coupé en plein mot dans un titre : ${m.brokenHeadingWords.slice(0, 2).map(x => `« ${x.word} » (${x.el})`).join(' ; ')}.`, '15 S30');
    const cpl = m.lineLengths.map(l => l.cpl); const mcpl = median(cpl);
    const long = m.lineLengths.filter(l => l.cpl > 90);
    if (long.length) add(long.length >= 3 ? 'fort' : 'à vérifier', 'ligne-longue', `${long.length} paragraphe(s) à plus de 90 caractères par ligne (médiane ${mcpl}) : ex. ${long[0].el}.`, '14 §4');
    if (m.overflow.sw > m.overflow.cw + 1) add('fort', 'debordement', `Défilement horizontal : page de ${m.overflow.sw} px pour ${m.overflow.cw} px. ${m.overflow.offenders.join(' ; ')}`, '14 §6');
    if (w === 1440) {
      const ui = m.emojis.filter(e => e.ui);
      if (ui.length) add('fort', 'emoji-icone', `${ui.length} emoji utilisé(s) comme icône : ${ui.slice(0, 3).map(e => `${e.char} dans ${e.where}`).join(' ; ')}.`, '15 S10');
      const f = m.fonts; const headGeneric = (f.titre || f['sous-titre'] || { generic: true }).generic;
      if (f.texte?.generic && headGeneric) add(['vitrine', 'produit'].includes(type) ? 'fort' : 'à vérifier', 'police-defaut', `Police par défaut partout (texte : ${f.texte.fam}, titres : ${(f.titre || f['sous-titre'])?.fam ?? '—'}). Choisir une famille au moins pour les titres.`, '15 S14');
      for (const g of m.grids.filter(g => g.kind === 'icônes')) add('fort', 'grille-icones', `Grille de ${g.n} cartes identiques avec icône en pastille : ${g.el}.`, '15 S3');
      for (const g of m.grids.filter(g => g.kind === 'texte' && g.n <= 6)) add('à vérifier', 'grille-uniforme', `Grille de ${g.n} blocs identiques (titre + texte) : ${g.el}. Hiérarchiser ou passer en liste.`, '15 S3');
      if (m.heroCentered && m.firstGridTop != null && m.firstGridTop < m.vh * 2.2 && m.grids.some(g => g.n === 3 && g.kind !== 'médias')) add('fort', 'hero-3-cartes', 'Gabarit « hero centré + 3 cartes » dès le premier écran.', '15 S2');
      if (m.kickers.n >= 2) add(m.kickers.n >= 3 ? 'fort' : 'à vérifier', 'kicker', `${m.kickers.n} titre(s) sur ${m.kickers.heads} surmonté(s) d'un sur-titre (ex. « ${m.kickers.ex.join(' », « ')} ») ; acceptable seulement si c'est un style défini par la charte.`, '15 S11');
      const mono = m.monoLabels.length;
      if (mono >= 4) add(mono >= 10 ? 'fort' : 'à vérifier', 'chasse-fixe', `${mono} textes en chasse fixe hors code : ${m.monoLabels.slice(0, 3).join(' ; ')}. La réserver au code et aux commandes.`, '15 S22');
      if (['vitrine', 'produit'].includes(type)) {
        const signs = [
          m.darkPage && 'fond sombre par défaut', mono >= 4 && 'chasse fixe décorative', m.twoTone.n >= 2 && `${m.twoTone.n} titres en deux tons`,
          m.kickers.n >= 2 && 'sur-titres répétés', m.heroCentered && 'ouverture centrée', m.gridBackdrop.length && 'trame quadrillée en fond',
          (m.deco.halos.length || m.deco.violet) && 'halo ou dégradé violet', m.grids.some(g => g.kind !== 'médias' && g.kind !== 'tarifs') && 'grille de blocs identiques',
        ].filter(Boolean);
        if (signs.length >= 3) add(signs.length >= 4 ? 'fort' : 'à vérifier', 'interchangeable', `${signs.length} signes d'une page interchangeable réunis : ${signs.join(', ')}. Chacun se défend seul ; ensemble, ils refont la page par défaut.`, '15 S34');
      }
      if (type === 'vitrine') { // une fiche produit a besoin de ses options dès l'ouverture
        const { words, controls } = m.firstScreen;
        const over = [words > 70 && `${words} mots (repère ≤ 70)`, controls > 4 && `${controls} commandes (repère ≤ 4)`].filter(Boolean);
        if (over.length) add('à vérifier', 'premier-ecran', `Premier écran chargé à ${w} px : ${over.join(', ')}. Regarder la capture : une idée, une preuve, une action ; le reste descend (fiche 25).`, '15 S35');
      }
      cardSignals(m, add);
      if (m.pills >= 10) add('à vérifier', 'pilules', `${m.pills} pilules ou badges arrondis sur la page.`, '15 S8');
      if (m.deco.shadows >= 6 && m.deco.surfaces && m.deco.shadows / m.deco.surfaces >= 0.5) add('à vérifier', 'ombres', `${m.deco.shadows} surfaces avec ombre floue sur ${m.deco.surfaces} : une ombre signale un calque, pas une carte posée.`, '15 S9');
      if (m.deco.glass >= 3) add(m.deco.glass >= 6 ? 'fort' : 'à vérifier', 'verre', `Verre dépoli (backdrop-filter) sur ${m.deco.glass} éléments.`, '15 S6');
      if (m.sameSections.maxRun >= 3) add('à vérifier', 'sections-identiques', `${m.sameSections.maxRun} sections consécutives de structure identique sur ${m.sameSections.total}.`, '15 S12');
    }
  }
  if (w === 1440) { // passes clair et sombre
    const d = m.deco; const sev = allowGradients ? 'à vérifier' : 'fort';
    if (d.gradientText.length) add(sev, 'titre-degrade', `Texte en dégradé : ${d.gradientText.slice(0, 2).join(' ; ')}.`, '15 S5');
    if (d.halos.length) add(sev, 'halo', `${d.halos.length} halo(s) ou flou(s) décoratif(s) : ${d.halos.slice(0, 2).join(' ; ')}.`, '15 S4');
    if (d.glows.length) add(sev, 'lueur', `${d.glows.length} lueur(s) colorée(s) (ombre saturée ≥ 24 px) : ${d.glows.slice(0, 2).join(' ; ')}.`, '15 S4');
    if (d.violet) add(sev, 'violet', `${d.violet} dégradé(s) dans la gamme violet-indigo (teinte 245–300°).`, '15 S4');
    if (d.gradients.length >= 3) add('à vérifier', 'degrades', `${d.gradients.length} fonds en dégradé coloré : ${d.gradients.slice(0, 2).join(' ; ')}.`, '15 S4');
    const c = m.contrast;
    if (c.failing.length) {
      const share = c.failing.length / Math.max(1, c.checked);
      add(c.failing.length >= 3 || share > 0.05 ? 'fort' : 'à vérifier', 'contraste', `${c.failing.length} texte(s) sous le seuil WCAG sur ${c.checked} mesurés${c.grayOnGray ? `, dont ${c.grayOnGray} gris sur gris` : ''} : ${c.failing.slice(0, 3).map(f => `${f.el} ${f.ratio}:1`).join(' ; ')}.`, '15 S7');
    }
  }
  return { F, layout };
}

/* ------------------------------------------------------------------ */
/* Exécution                                                           */
/* ------------------------------------------------------------------ */
let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); }
catch { browser = await chromium.launch(); }
const report = [];
let anyStrong = false;
for (const t of targets) {
  const url = /^https?:|^file:/.test(t) ? t : pathToFileURL(resolve(t)).href;
  if (!/^https?:/.test(t) && !existsSync(resolve(t.replace(/^file:\/\//, '')))) { console.error(`Introuvable : ${t}`); continue; }
  const passes = widths.map(w => ({ w, pass: 'light' }));
  if (!flag('--no-dark')) passes.push({ w: 1440, pass: 'dark' });
  if (flag('--mobile')) passes.push({ w: 390, pass: 'mobile' });
  let type = forcedType, typeWhy = 'imposé (--type)';
  const findings = []; const layouts = {};
  for (const { w, pass } of passes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: pass === 'dark' ? 'dark' : 'light', reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' }).catch(() => page.goto(url, { waitUntil: 'load' }));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const m = await page.evaluate(measure);
    if (type === 'auto') [type, typeWhy] = guessType(m.hints);
    const { F, layout } = analyse(type, w, m, pass);
    findings.push(...F);
    if (pass === 'light') layouts[w] = layout;
    if (shotsDir && pass !== 'dark') { mkdirSync(shotsDir, { recursive: true }); await page.screenshot({ path: `${shotsDir}/${basename(t).replace(/\W+/g, '_')}-${w}.png`, fullPage: true }); }
    await ctx.close();
  }
  // fusion des signaux identiques sur plusieurs largeurs
  const merged = new Map();
  for (const f of findings) {
    const key = f.sev + f.id + (['largeur', 'colonne-etroite', 'colonnes', 'ligne-longue', 'debordement', 'marges-vides', 'cartes', 'cartes-imbriquees'].includes(f.id) ? '' : f.msg);
    if (!merged.has(key)) merged.set(key, { ...f, ws: [] });
    merged.get(key).ws.push(f.pass === 'dark' ? `${f.w} sombre` : `${f.w}`);
  }
  const list = [...merged.values()].sort((a, b) => (a.sev === 'fort' ? 0 : 1) - (b.sev === 'fort' ? 0 : 1));
  const strong = list.filter(f => f.sev === 'fort').length;
  if (strong) anyStrong = true;
  console.log(`\n■ ${t}\n  Type : ${type} (${typeWhy})`);
  console.log('  Largeur utilisée : ' + Object.entries(layouts).map(([w, l]) => `${w} px → ${pct(l.span)} (marges ${l.ml}/${l.mr} px, ${l.maxCols} col. max)`).join(' | '));
  for (const f of list) console.log(`  ${f.sev === 'fort' ? 'FORT       ' : 'À VÉRIFIER '} [${f.id}] (${f.ws.join(', ')}) ${f.msg} → fiche ${f.fiche}`);
  console.log(`  Bilan : ${strong} fort, ${list.length - strong} à vérifier.`);
  console.log('  Ce bilan ne juge pas le caractère. Ouvrir la capture et répondre : « Cet écran est-il mémorable, et pourquoi ? » (fiche 15, contrôle manuel).');
  report.push({ target: t, type, typeWhy, layouts, findings: list });
}
await browser.close();
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2));
process.exit(anyStrong ? 1 : 0);
