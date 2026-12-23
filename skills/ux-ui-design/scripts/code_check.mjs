#!/usr/bin/env node
/**
 * code_check.mjs — détecteur de slop dans le CODE d'une interface (skill ux-ui-design, fiche 17).
 *
 * Complète slop_check.mjs, qui regarde la page RENDUE dans un navigateur. Ici, on lit les fichiers :
 * CSS, HTML (blocs <style> et attributs style compris), JSX, TSX, Vue, Svelte. Aucune dépendance, aucun réseau.
 *
 * Contrôles (détail et raison : fiche 17 §3) :
 *   CSS  K1 couleur en dur hors variables · K2 ombre hors échelle · K3 trait + grande ombre sur la même surface
 *        K4 ease-in · K5 durée ou délai > 300 ms · K6 transition: all · K7 animation de la mise en page (width, top…)
 *        K8 scale(0) · K9 aucun prefers-reduced-motion · K10 focus retiré sans remplacement
 *        K11 texte < 14 px · K12 interligne < 1,3 sur du texte courant · K13 interlettrage abusif · K14 texte en dégradé
 *        K27 sur-titre uppercase répété · K28 police système en titre
 *   HTML K20 saut de niveau de titre · K21 texte de remplissage · K22 image sans alt · K23 image de banque factice
 *        K24 emoji en icône · K25 fausse urgence · K26 date ou horodatage machine affiché tel quel
 *        K29 logo terminé par un point final · K30 sur-titre isolé juste avant le titre principal <h1>
 *
 * Une exception voulue se déclare dans le code, avec sa raison, sur la ligne ou celle du dessus :
 *   transition: stroke-dashoffset 1100ms …; /* slop-ok: le remplissage raconte la progression *\/
 *
 * Le texte affiché regroupe les constats « à vérifier » par règle et montre les cinq plus utiles ; --tout liste chaque ligne.
 *
 * Usage : node code_check.mjs <fichier|dossier> [autre…] [--json] [--tout] [--only K4,K5]
 * Code de sortie : 0 sans constat « fort », 1 sinon, 2 erreur d'usage.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) {
  console.log('Usage : node code_check.mjs <fichier|dossier> [autre…] [--json] [--tout] [--only K4,K5]');
  process.exit(args.length ? 0 : 2);
}
const JSON_OUT = args.includes('--json');
const ALL = args.includes('--tout');
const onlyIdx = args.indexOf('--only');
const ONLY = onlyIdx >= 0 ? new Set(args[onlyIdx + 1].split(',')) : null;
const targets = args.filter((a, i) => !a.startsWith('--') && !(onlyIdx >= 0 && i === onlyIdx + 1));

const EXT = new Set(['.css', '.scss', '.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'out', 'coverage', 'vendor', 'playwright-report', 'test-results']);
const files = [];
const walk = (p) => {
  const st = statSync(p);
  if (st.isDirectory()) { for (const f of readdirSync(p)) if (!SKIP.has(f) && !f.startsWith('.')) walk(join(p, f)); }
  else if (EXT.has(extname(p).toLowerCase())) files.push(p);
};
targets.forEach(walk);

const findings = [];
const exempted = []; // constats tus par « slop-ok » : comptés, jamais cachés
const add = (id, sev, file, line, excerpt, msg, raw) => {
  if (ONLY && !ONLY.has(id)) return;
  const lines = raw.split('\n');
  if (/slop-ok/i.test(lines[line - 1] || '') || /slop-ok/i.test(lines[line - 2] || '')) { exempted.push({ id, severity: sev, file: relative(process.cwd(), file), line }); return; }
  findings.push({ id, severity: sev, file: relative(process.cwd(), file), line, excerpt: excerpt.trim().replace(/\s+/g, ' ').slice(0, 110), message: msg });
};

const ms = (v) => (/ms$/.test(v) ? parseFloat(v) : parseFloat(v) * 1000);
// Les virgules de var(), steps() et cubic-bezier() ne séparent pas des effets.
// Conserver les temps littéraux et les replis simples, sans calculer la cascade.
function motionTimes(prop, value) {
  let flat = value.replace(/var\(\s*--[\w-]+\s*,\s*([+-]?[\d.]+m?s)\s*\)/gi, '$1');
  while (/\([^()]*\)/.test(flat)) flat = flat.replace(/\([^()]*\)/g, ' ');
  let duration = 0, delay = 0;
  for (const effect of flat.split(',')) {
    const times = effect.toLowerCase().split(/\s+/)
      .filter((t) => /^[+-]?(?:\d*\.)?\d+m?s$/.test(t)).map(ms);
    if (prop.endsWith('-delay')) delay = Math.max(delay, times[0] ?? 0);
    else {
      duration = Math.max(duration, times[0] ?? 0);
      delay = Math.max(delay, times[1] ?? 0);
    }
  }
  return { duration, delay };
}
const px = (v) => { const n = parseFloat(v); if (/rem$|em$/.test(v)) return n * 16; if (/px$/.test(v)) return n; return NaN; };
const TEXT_SEL = /(^|[\s,>+~])(body|p|li|dd|td|th|blockquote|figcaption|label)(?![\w-])(?![^,]*::?(before|after|marker))/;
// K10 se juge à la fin : un titre qui reçoit le focus par programme (tabindex="-1") n'est pas une commande,
// et un anneau :focus-visible peut être défini pour tout le projet dans un autre fichier.
const focusRemoved = [];
const programmatic = new Set();
let globalFocusRing = false;
const lastPart = (sel) => sel.trim().split(/[\s>+~]+/).pop().replace(/:focus(-visible|-within)?\b/g, '');
const isProgrammatic = (sel) => sel.split(',').every((s) => {
  const part = lastPart(s);
  if (/tabindex=["']?-1/i.test(part)) return true;
  const names = part.match(/^[a-z][\w-]*|[.#][\w-]+|\[[\w-]+/gi) || [];
  return names.some((n) => programmatic.has(n.replace('[', '@')));
});
let motionSeen = null, reducedSeen = false, pseudoAnimSeen = null, reducedCoversPseudo = false;

/** Parcourt un CSS : appelle visit(selector, prop, value, line, atRules, blockDecls) pour chaque déclaration. */
function walkCss(css, lineOffset, visit, onBlock) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const stack = []; let buf = ''; let bufLine = 1; let line = 1;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '{') {
      const sel = buf.trim(); stack.push({ sel, decls: [], line: line + lineOffset }); buf = ''; bufLine = line;
    } else if (ch === ';' || ch === '}') {
      const d = buf.trim(); const top = stack[stack.length - 1];
      if (d && top && !top.sel.startsWith('@') && d.includes(':')) {
        const k = d.indexOf(':'); const prop = d.slice(0, k).trim().toLowerCase(); const value = d.slice(k + 1).trim();
        const at = stack.filter((s) => s.sel.startsWith('@')).map((s) => s.sel);
        const declLine = bufLine + lineOffset + (buf.slice(0, buf.indexOf(d)).match(/\n/g) || []).length;
        top.decls.push({ prop, value });
        visit(top.sel, prop, value, declLine, at);
      }
      buf = ''; bufLine = line;
      if (ch === '}') { const b = stack.pop(); if (b && onBlock) onBlock(b); }
    } else { buf += ch; }
    if (ch === '\n') line++;
  }
}

function checkCss(css, file, raw, lineOffset = 0) {
  const usesVars = /var\(--/.test(css);
  const hasFocusVisible = /:focus-visible/.test(css);
  if (/prefers-reduced-motion/.test(css)) reducedSeen = true;
  walkCss(css, lineOffset, (sel, prop, value, line, at) => {
    if (/^outline/.test(prop) && !/^(none|0(px)?)$/.test(value) && sel.split(',').some((s) => /^\s*(\*|:root|:where\(.*\)|:is\(.*\))?\s*:focus-visible\s*$/.test(s))) globalFocusRing = true;
    const ex = `${prop}: ${value}`;
    const isDef = prop.startsWith('--');
    // K1 : couleur littérale dans un fichier qui a déjà des variables (les définitions de variables sont la source)
    if (usesVars && !isDef && /#[0-9a-f]{3,8}\b|rgba?\(\s*\d|hsla?\(\s*\d/i.test(value) && !/var\(--/.test(value) && !/^(box-shadow|text-shadow|filter)$/.test(prop)) {
      add('K1', 'à vérifier', file, line, ex, 'Couleur en dur alors que le fichier utilise des variables : passer par la variable de sens (ou en créer une à la source).', raw);
    }
    // K2 : ombre hors échelle
    if (!isDef && prop === 'box-shadow' && !/var\(--|^none$|^inherit$|inset/.test(value) && !/^0 0 0 \d+px/.test(value)) {
      add('K2', 'à vérifier', file, line, ex, "Ombre improvisée : utiliser l'échelle d'élévation du projet (posé, flottant, au-dessus de tout).", raw);
    }
    // K4 : ease-in seul
    if (/^(transition|animation)(-timing-function)?$/.test(prop) && /(^|[\s,])ease-in(?!-)/.test(value)) {
      add('K4', 'fort', file, line, ex, 'ease-in fait démarrer lentement : une interface doit répondre tout de suite (ease-out, ou ease-in-out pour un déplacement).', raw);
    }
    const inReduced = at.some((a) => /prefers-reduced-motion/i.test(a) && /reduce/i.test(a));
    if (inReduced && /::(before|after)\b/i.test(sel) && /(animation|transition)/i.test(prop)) {
      reducedCoversPseudo = true;
    }
    // K5 : le second temps d’un raccourci CSS est le délai avant le départ.
    if (/^(transition|animation)(-duration|-delay|-name)?$/.test(prop)) {
      const { duration, delay } = motionTimes(prop, value);
      const signals = [];
      if (duration > 300) signals.push('Durée de ' + duration + ' ms');
      if (delay > 300) signals.push('Délai de départ de ' + delay + ' ms');
      if (signals.length) add('K5', 'à vérifier', file, line, ex,
        signals.join(' · ') + '. Vérifier le temps d’accès à la donnée et le bénéfice du mouvement.', raw);
      if (motionSeen === null && duration > 0) motionSeen = { file, line };
      if (!inReduced && pseudoAnimSeen === null && /::(before|after)\b/i.test(sel) && !/^(none|unset|initial)\b/i.test(value) && (duration > 0 || /^animation(-name)?$/.test(prop))) {
        pseudoAnimSeen = { file, line, ex: `${sel} { ${ex} }` };
      }
    }
    // K6 : transition: all
    if ((prop === 'transition' && /(^|,)\s*all\b/.test(value)) || (prop === 'transition-property' && /\ball\b/.test(value))) {
      add('K6', 'fort', file, line, ex, 'transition: all anime aussi ce qui ne devrait pas bouger et coûte cher : nommer les propriétés.', raw);
    }
    // K7 : animer la mise en page
    if ((prop === 'transition' || prop === 'transition-property') && /(^|[\s,])(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*|max-height|max-width)\b/.test(value)) {
      add('K7', 'à vérifier', file, line, ex, 'Animer width, height ou la position recalcule la mise en page à chaque image : passer par transform (scale, translate).', raw);
    }
    // K8 : scale(0)
    if (/scale\(\s*0(\.0+)?\s*\)/.test(value)) add('K8', 'à vérifier', file, line, ex, "Rien n'apparaît de nulle part : partir de scale(0.9 à 0.97) avec un fondu.", raw);
    // K10 : focus retiré
    if (prop === 'outline' && /^(none|0)\b/.test(value) && !hasFocusVisible) {
      focusRemoved.push([sel, ex, file, line, raw]);
    }
    // K11 : texte trop petit
    if (prop === 'font-size') { const v = px(value); if (v && v < 14 && !/kbd|badge|axis|axe|tick|legend|caption|small|label|tag|count/i.test(sel)) add('K11', 'à vérifier', file, line, `${sel} { ${ex} }`, `Texte à ${v} px : 14 px minimum pour du texte qu'on lit (12–13 px seulement pour étiquettes et axes).`, raw); }
    if (prop === 'font' && /\b(\d*\.?\d+)(px|rem)\b/.test(value)) { const m = value.match(/\b(\d*\.?\d+)(px|rem)\b/); const v = px(m[0]); if (v < 14 && TEXT_SEL.test(sel)) add('K11', 'à vérifier', file, line, `${sel} { ${ex} }`, `Texte courant à ${v} px : 14 px minimum.`, raw); }
    // K12 : interligne serré sur du texte courant
    if (prop === 'line-height' && /^\d*\.?\d+$/.test(value) && parseFloat(value) < 1.3 && TEXT_SEL.test(sel)) {
      add('K12', 'à vérifier', file, line, `${sel} { ${ex} }`, 'Interligne sous 1,3 sur du texte courant : viser 1,4 à 1,6.', raw);
    }
    // K13 : interlettrage
    if (prop === 'letter-spacing') {
      const em = /em$/.test(value) ? parseFloat(value) : NaN;
      if (em > 0.05 && TEXT_SEL.test(sel)) add('K13', 'à vérifier', file, line, `${sel} { ${ex} }`, 'Interlettrage large sur du texte courant : gêne la lecture (réservé aux capitales courtes).', raw);
      if (em < -0.03) add('K13', 'à vérifier', file, line, `${sel} { ${ex} }`, "Lettres écrasées : au-delà de -0,03 em, les grands titres se touchent ; vérifier à l'œil.", raw);
    }
    // K14 : texte en dégradé
    if (/^(-webkit-)?background-clip$/.test(prop) && /text/.test(value)) add('K14', 'fort', file, line, ex, 'Texte en dégradé : effet sans propos, illisible en contraste élevé (signature S5).', raw);
    // K27 : classe de sur-titre en capitales
    if (prop === 'text-transform' && /uppercase/i.test(value) && /eyebrow|kicker|overline|surtitre|sur-titre/i.test(sel)) {
      add('K27', 'à vérifier', file, line, `${sel} { ${ex} }`, 'Sur-titre en capitales (signature S11) : vérifier qu’il marque une vraie séquence voulue par la charte.', raw);
    }
    // K28 : police système par défaut sur un titre principal
    if ((prop === 'font-family' || prop === 'font') && /(^|[\s,])(h1|h2|\.hero-title|\.display)\b/i.test(sel) && /^\s*(?:[\d.]+\w*\s+)?["']?(system-ui|-apple-system|Segoe UI|Arial|Roboto|Inter)\b/i.test(value)) {
      add('K28', 'à vérifier', file, line, `${sel} { ${ex} }`, 'Police système ou générique sur un titre : envisager une voix typographique propre en mode persuader/exposer (S26) ou justifier avec slop-ok.', raw);
    }
  }, (block) => {
    // K3 : trait fin + grande ombre diffuse sur la même surface
    const border = block.decls.find((d) => /^border(-width)?$/.test(d.prop) && /\b1px\b/.test(d.value));
    const shadow = block.decls.find((d) => { const m = d.prop === 'box-shadow' && d.value.match(/-?\d*\.?\d+(?:px)?\s+-?\d*\.?\d+(?:px)?\s+(\d*\.?\d+)px/); return m && parseFloat(m[1]) >= 16; });
    if (border && shadow) add('K3', 'à vérifier', file, block.line, `${block.sel} { border… ; box-shadow: ${shadow.value} }`, 'Trait fin et grande ombre sur la même surface : choisir. Ombre pour un calque qui flotte, trait pour une limite ou un état.', raw);
  });
}

const EMOJI = /\p{Extended_Pictographic}/u;
// Balises ouvrantes, guillemets et accolades JSX compris : « onClick={() => x} » contient un « > » qui ne ferme rien.
function openTags(text) {
  const tags = [];
  for (const m of text.matchAll(/<([a-zA-Z][\w.-]*)(?=[\s/>])/g)) {
    let i = m.index + m[0].length, quote = '', depth = 0;
    for (; i < text.length; i++) {
      const c = text[i];
      if (quote) { if (c === quote) quote = ''; } else if (c === '"' || c === "'" || c === '`') quote = c;
      else if (c === '{') depth++; else if (c === '}') depth--;
      else if (c === '>' && depth <= 0) break;
    }
    tags.push({ name: m[1], attrs: text.slice(m.index + m[0].length, i), start: m.index, end: i + 1 });
  }
  return tags;
}
const NAMED = /(^|\s)(aria-label|aria-labelledby|title)\s*=\s*(\{|"\s*[^"\s]|'\s*[^'\s])/;
const SPREAD = /\{\s*\.\.\./;
function checkMarkup(src, file) {
  const lineAt = (idx) => src.slice(0, idx).split('\n').length;
  // CSS embarqué
  for (const m of src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) checkCss(m[1], file, src, lineAt(m.index) - 1);
  for (const m of src.matchAll(/\sstyle="([^"]*)"/g)) checkCss(`x{${m[1]}}`, file, src, lineAt(m.index) - 1);
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  let text = src.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, blank).replace(/<!--[\s\S]*?-->/g, blank);
  // un commentaire de composant qui cite « <img> » n'est pas une image
  if (/\.(jsx|tsx)$/i.test(file)) text = text.replace(/(?<=^|[\s{;])\/\*[\s\S]*?\*\//g, blank).replace(/^[ \t]*\/\/.*$/gm, blank);
  // formulaire masqué (déclaration pour l'hébergeur) : personne ne le remplit
  const hiddenForms = [...text.matchAll(/<form\b[^>]*\shidden(?=[\s=>])[^>]*>[\s\S]*?<\/form>/gi)].map((m) => [m.index, m.index + m[0].length]);
  // K20 : saut de niveau de titre
  let prev = 0;
  for (const m of text.matchAll(/<h([1-6])\b/gi)) {
    const lv = +m[1];
    if (prev && lv > prev + 1) add('K20', 'à vérifier', file, lineAt(m.index), m[0], `Titre h${lv} juste après un h${prev} : les niveaux ne se sautent pas (lecteurs d'écran, plan du document).`, src);
    prev = lv;
  }
  const rules = [
    ['K23', 'fort', /\b(images\.unsplash\.com|picsum\.photos|placehold\.(co|it)|via\.placeholder\.com|dummyimage\.com|placekitten\.com|loremflickr\.com)/gi, 'Image de banque ou factice chargée depuis un service tiers : utiliser une vraie image du projet, hébergée avec lui.'],
    ['K25', 'à vérifier', /\b(plus que \d+|offre limitée|dernière chance|ne ratez pas|expire dans|derniers? exemplaires?|only \d+ left|limited time)\b/gi, "Urgence fabriquée : ne l'écrire que si elle est vraie et vérifiable."],
    ['K26', 'à vérifier', />[^<{}]*\b(\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?|\d{10,13})\b[^<{}]*</g, 'Format machine affiché tel quel : écrire la date pour un humain (« 5 déc. 2026 », « il y a 2 h »).'],
  ];
  for (const [id, sev, re, msg] of rules) for (const m of text.matchAll(re)) add(id, sev, file, lineAt(m.index), m[0], msg, src);
  // K21 : texte de remplissage, cherché seulement dans le texte visible (pas dans les classes ni les attributs)
  for (const t of text.matchAll(/>([^<]+)</g)) {
    const m = t[1].match(/\b(lorem ipsum|dolor sit amet|votre texte ici|your text here|texte à remplacer|placeholder text)\b/i) || t[1].match(/\b(TODO|TBD|FIXME)\b/);
    if (m) add('K21', 'fort', file, lineAt(t.index + 1 + m.index), m[0], 'Texte de remplissage livré : écrire le vrai contenu, ou marquer clairement le provisoire hors de la page.', src);
  }
  // K22 : image sans alt
  for (const m of text.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)) add('K22', 'fort', file, lineAt(m.index), m[0], 'Image sans attribut alt : alt="" si décorative, sinon ce que montre l\'image.', src);
  // K31 à K36 : obstacles à l'usage que le balisage montre sans navigateur
  const tags = openTags(text);
  const labelled = new Set([...text.matchAll(/\b(?:for|htmlFor)=["']([^"']+)["']/g)].map((m) => m[1]));
  const dynamicLabels = /\bhtmlFor=\{/.test(text);
  for (const t of tags) {
    if (/^(h[1-6]|main|section|article|div|p|header|form|legend|span)$/i.test(t.name) && /\stabindex\s*=\s*[{"']*\s*-1/i.test(t.attrs) && !/\srole\s*=/.test(t.attrs)) {
      if (!/^(div|span|section)$/i.test(t.name)) programmatic.add(t.name.toLowerCase());
      for (const m of t.attrs.matchAll(/\s(data-[\w-]+)/g)) programmatic.add('@' + m[1]);
      const cls = t.attrs.match(/\sclass(?:Name)?\s*=\s*\{?["'`]([^"'`]+)/); if (cls) for (const c of cls[1].split(/\s+/)) programmatic.add('.' + c);
      const id = t.attrs.match(/\sid\s*=\s*["']([^"']+)/); if (id) programmatic.add('#' + id[1]);
    }
    const a = t.attrs, line = lineAt(t.start), ex = `<${t.name}${a}`.replace(/\s+/g, ' ').slice(0, 90);
    if (t.name === 'meta' && /viewport/i.test(a) && /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?(?![\d.])/i.test(a))
      add('K31', 'fort', file, line, ex, 'Zoom bloqué : retirer user-scalable et maximum-scale (WCAG 1.4.4).', src);
    if (/^(div|span|li|td|tr|p)$/.test(t.name) && /\son(click|Click)\s*=/.test(a) && !/\srole\s*=/.test(a) && !SPREAD.test(a))
      add('K32', 'à vérifier', file, line, ex, 'Clic posé sur un élément neutre : <button> pour une action, <a href> pour aller ailleurs. Sans objet si un vrai bouton à l’intérieur fait la même chose.', src);
    if (/\sonPaste\s*=[\s\S]*preventDefault|\sonpaste\s*=\s*["']\s*return false/.test(a))
      add('K34', 'fort', file, line, ex, 'Collage bloqué : il sert aux gestionnaires de mots de passe et aux codes reçus (WCAG 3.3.8).', src);
    if (t.name === 'button' && !NAMED.test(a) && !SPREAD.test(a)) {
      const end = text.indexOf('</button>', t.end);
      const inner = end < 0 || /\/\s*$/.test(a) ? '' : text.slice(t.end, end);
      const image = /<svg\b/i.test(inner) || /<img\b/i.test(inner);
      const words = inner.replace(/<title\b[^>]*>([^<]+)<\/title>/gi, '$1').replace(/<[^>]*>/g, ' ').trim();
      const alt = /\balt=(\{|"[^"]*[^"\s][^"]*"|'[^']*[^'\s][^']*')/.test(inner);
      if (image && !words && !alt && !/aria-label/.test(inner)) add('K33', 'fort', file, line, ex, 'Bouton réduit à une icône sans nom : ajouter aria-label (« Fermer », « Supprimer la ligne »).', src);
    }
    if (/^(input|select|textarea)$/.test(t.name) && !hiddenForms.some(([x, y]) => t.start > x && t.start < y) && !/\stype\s*=\s*["'](hidden|submit|button|reset|image)["']/i.test(a) && !NAMED.test(a) && !SPREAD.test(a) && !/\shidden(?=[\s=/]|$)|\saria-hidden\s*=\s*["']true/.test(a)) {
      const id = a.match(/\sid\s*=\s*["']([^"']+)["']/);
      const before = text.slice(0, t.start);
      const wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label>');
      const dynamic = /\sid\s*=\s*\{/.test(a) && dynamicLabels;
      if (!wrapped && !dynamic && !(id && labelled.has(id[1]))) add('K35', 'à vérifier', file, line, ex, 'Champ sans étiquette trouvée dans ce fichier : <label for> visible ; un placeholder disparaît à la frappe.', src);
    }
    if (t.name === 'img' && !SPREAD.test(a) && !(/\swidth\s*=/.test(a) && /\sheight\s*=/.test(a)) && !/aspect-ratio|\ssrc\s*=\s*["']data:/.test(a))
      add('K36', 'à vérifier', file, line, ex, 'Image sans width et height : la page saute au chargement, sauf si le CSS réserve déjà la place (aspect-ratio).', src);
  }
  // K24 : emoji en icône dans un bouton, un lien, un titre ou un début d'élément de liste
  for (const m of text.matchAll(/<(button|a|h[1-6]|li)\b[^>]*>\s*([^<]{0,6})/gi)) {
    if (EMOJI.test(m[2])) add('K24', 'à vérifier', file, lineAt(m.index), m[0], "Emoji utilisé comme icône d'interface : rendu variable selon le système ; prendre une icône du jeu choisi (signature S10).", src);
  }
  // K29 : logo / wordmark terminé par un point final généré (S24)
  for (const m of text.matchAll(/class="[^"]*\b(?:logo|brand|wordmark)\b[^"]*"[^>]*>\s*[A-Za-zÀ-ÿ0-9_-]{2,24}\.\s*</gi)) {
    add('K29', 'à vérifier', file, lineAt(m.index), m[0], 'Nom de marque terminé par un point final (signature S24) : tic fréquent des logos générés ; retirer le point sauf vraie marque déposée.', src);
  }
  // K30 : sur-titre / eyebrow juste avant un <h1> (S11)
  for (const m of text.matchAll(/<(?:span|p|div)\b[^>]*class="[^"]*(?:eyebrow|kicker|overline)[^"]*"[^>]*>[^<]{2,50}<\/(?:span|p|div)>\s*<h1\b/gi)) {
    add('K30', 'à vérifier', file, lineAt(m.index), m[0].slice(0, 90), 'Sur-titre juste au-dessus du <h1> (signature S11) : laisser le titre parler seul ou justifier.', src);
  }
}

for (const f of files) {
  const raw = readFileSync(f, 'utf8');
  const ext = extname(f).toLowerCase();
  if (ext === '.css' || ext === '.scss') checkCss(raw, f, raw);
  else checkMarkup(raw, f);
}
if (motionSeen && !reducedSeen) add('K9', 'fort', motionSeen.file, motionSeen.line, 'transition / animation', 'Le projet anime mais ne gère prefers-reduced-motion nulle part.', '');
if (pseudoAnimSeen && !reducedCoversPseudo) add('K9', 'à vérifier', pseudoAnimSeen.file, pseudoAnimSeen.line, pseudoAnimSeen.ex, 'Animation ou transition sur pseudo-élément (::before / ::after) sans règle explicitant *::before / *::after dans prefers-reduced-motion: reduce (* seul ne les coupe pas).', '');

for (const [sel, ex, file, line, raw] of focusRemoved) {
  if (isProgrammatic(sel)) continue;
  if (globalFocusRing) add('K10', 'à vérifier', file, line, `${sel} { ${ex} }`, 'Focus retiré ici, alors qu’un anneau :focus-visible existe pour tout le projet : vérifier au clavier lequel gagne.', raw);
  else add('K10', 'fort', file, line, `${sel} { ${ex} }`, 'Focus retiré sans :focus-visible de remplacement : le clavier perd sa position.', raw);
}

// Du plus gênant pour la personne au plus cosmétique ; les règles absentes de la liste passent ensuite, par nombre.
const USE_FIRST = ['K10', 'K32', 'K35', 'K9', 'K20', 'K26', 'K25', 'K36', 'K12', 'K11', 'K7', 'K30', 'K27', 'K24'];
const rank = (id) => (USE_FIRST.includes(id) ? USE_FIRST.indexOf(id) : USE_FIRST.length);
function printGrouped(list) {
  const groups = new Map();
  for (const x of list) { if (!groups.has(x.id)) groups.set(x.id, []); groups.get(x.id).push(x); }
  const sorted = [...groups].sort(([a, x], [b, y]) => rank(a) - rank(b) || y.length - x.length);
  const top = sorted.slice(0, 5);
  if (top.length) console.log('\nÀ VÉRIFIER, regroupé par cause (une cause se corrige souvent en un seul endroit)');
  for (const [id, xs] of top) {
    const per = new Map(); for (const x of xs) per.set(x.file, (per.get(x.file) || 0) + 1);
    const heavy = [...per].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([f, n]) => `${f} (${n})`).join(', ');
    console.log(`  ${id.padEnd(3)} × ${xs.length} dans ${per.size} fichier(s), surtout ${heavy}\n      ex. l.${xs[0].line} ${xs[0].excerpt}\n      → ${xs[0].message}`);
  }
  if (sorted.length > top.length) console.log(`  Moins prioritaires : ${sorted.slice(5).map(([id, xs]) => `${id} × ${xs.length}`).join(', ')}. Détail : --tout, ou --only ${sorted[5][0]}.`);
}

const order = { fort: 0, 'à vérifier': 1 };
findings.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
if (JSON_OUT) console.log(JSON.stringify({ files: files.length, findings, exempted }, null, 1));
else {
  let cur = '';
  for (const x of findings) {
    if (!ALL && x.severity !== 'fort') continue;
    if (x.file !== cur) { cur = x.file; console.log('\n■ ' + cur); }
    console.log(`  ${x.severity === 'fort' ? 'FORT      ' : 'À VÉRIFIER'} ${x.id.padEnd(3)} l.${String(x.line).padEnd(4)} ${x.excerpt}\n             → ${x.message}`);
  }
  if (!ALL) printGrouped(findings.filter((x) => x.severity !== 'fort'));
  const strong = findings.filter((x) => x.severity === 'fort').length;
  console.log(`\n${files.length} fichier(s) lus · ${strong} fort · ${findings.length - strong} à vérifier. Fiche 17 pour le détail et le format des plans de correction.`);
  if (exempted.length) {
    const ids = [...new Set(exempted.map((x) => x.id))].join(', ');
    console.log(`${exempted.length} constat(s) tus par « slop-ok » (${ids}), à annoncer dans le compte rendu.${exempted.length >= 8 ? ' À ce nombre, ce ne sont plus des exceptions : relire la règle ou le design.' : ''}`);
  }
}
process.exit(findings.some((x) => x.severity === 'fort') ? 1 : 0);
