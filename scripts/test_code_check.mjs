/** Contrôles K31 à K36 de code_check.mjs : chaque défaut est vu, chaque forme correcte est laissée tranquille. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const TOOL = fileURLToPath(new URL('../skills/ux-ui-design/scripts/code_check.mjs', import.meta.url));
const ids = (source, name = 'page.html') => {
  const dir = mkdtempSync(join(tmpdir(), 'code-check-'));
  try {
    writeFileSync(join(dir, name), source);
    const run = spawnSync(process.execPath, [TOOL, dir, '--json', '--only', 'K31,K32,K33,K34,K35,K36'], { encoding: 'utf8' });
    return JSON.parse(run.stdout).findings.map((f) => f.id).sort();
  } finally { rmSync(dir, { recursive: true, force: true }); }
};

const cas = [
  ['K31', '<meta name="viewport" content="width=device-width, user-scalable=no">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=10">'],
  ['K32', '<div class="carte" onclick="ouvrir()">Ouvrir</div>', '<div role="option" onclick="choisir()">A</div><button onclick="ouvrir()">Ouvrir</button>'],
  ['K33', '<button class="x"><svg viewBox="0 0 9 9"><path d="M0 0"/></svg></button>', '<button aria-label="Fermer"><svg></svg></button><button><svg></svg> Fermer</button><button><img src="x.svg" alt="Fermer" width="9" height="9"></button><button><svg><title>Fermer</title></svg></button>'],
  ['K35', '<input type="email" placeholder="E-mail">', '<label for="m">E-mail</label><input id="m"><label>Nom <input></label><input type="hidden"><input type="file" hidden accept=".pdf"><input type="file" tabindex="-1" aria-hidden="true"><input aria-label="Rechercher">'],
  ['K36', '<img src="a.jpg" alt="Atelier">', '<img src="a.jpg" alt="Atelier" width="640" height="400">'],
];
for (const [id, faux, juste] of cas) test(id, () => {
  assert.deepEqual(ids(faux), [id]);
  assert.deepEqual(ids(juste), []);
});

test('JSX : flèches, accolades et propriétés transmises', () => {
  assert.deepEqual(ids('<div className="a" onClick={() => go(1 > 0)}>Ouvrir</div>', 'a.jsx'), ['K32']);
  assert.deepEqual(ids('<label htmlFor="c">Code</label><input id="c" onPaste={(e) => { e.preventDefault(); }} />', 'b.jsx'), ['K34']);
  assert.deepEqual(ids('<button {...props}><svg /></button><input {...field} /><button aria-label={nom}><svg /></button>', 'c.jsx'), []);
});

const analyse = (fichiers, ...options) => {
  const dir = mkdtempSync(join(tmpdir(), 'code-check-'));
  try {
    for (const [nom, contenu] of Object.entries(fichiers)) { mkdirSync(join(dir, nom, '..'), { recursive: true }); writeFileSync(join(dir, nom), contenu); }
    return spawnSync(process.execPath, [TOOL, dir, ...options], { encoding: 'utf8' }).stdout;
  } finally { rmSync(dir, { recursive: true, force: true }); }
};
const k10 = (fichiers) => JSON.parse(analyse(fichiers, '--json', '--only', 'K10')).findings.map((f) => f.severity);

test('K10 : titre focalisé par programme accepté, commande sans anneau refusée', () => {
  const titre = '<h2 className="t" data-screen-title tabIndex={-1}>Objectifs</h2>';
  assert.deepEqual(k10({ 'a.tsx': titre, 'a.css': '[data-screen-title]:focus { outline: none } .form h2:focus { outline: none }' }), []);
  assert.deepEqual(k10({ 'a.tsx': titre, 'a.css': '.bouton:focus { outline: none }' }), ['fort']);
  assert.deepEqual(k10({ 'a.css': '.bouton { outline: none }', 'b.css': ':focus-visible { outline: 3px solid blue }' }), ['à vérifier']);
  // un onglet hors tabulation (tabindex="-1") reste une commande
  assert.deepEqual(k10({ 'a.html': '<button class="onglet" tabindex="-1">A</button>', 'a.css': '.onglet:focus { outline: none }' }), ['fort']);
});

test('bruit écarté : commentaires, formulaires masqués, rapports de tests', () => {
  assert.deepEqual(ids('/* Chaque <img> reçoit ses dimensions */\n<p>Texte</p>', 'a.tsx'), []);
  assert.deepEqual(ids('<input type="file" accept="image/*"><img src="a.jpg" alt="A">', 'b.tsx'), ['K35', 'K36']);
  assert.deepEqual(ids('<form name="avis" netlify hidden><input name="note"></form>'), []);
  assert.match(analyse({ 'playwright-report/x.css': 'a { transition: all 1s }', '.cache/y.css': 'a { transition: all 1s }', 'z.css': 'a { color: red }' }), /1 fichier\(s\) lus · 0 fort/);
});

test('affichage : causes regroupées, usage avant décor, détail sur demande', () => {
  const css = `:root { --a: #000 } a { color: var(--a) } ${'b { color: #123456 } '.repeat(40)}`;
  const page = { 'a.css': css, 'a.html': '<div onclick="ouvrir()">Ouvrir</div>' };
  const court = analyse(page), long = analyse(page, '--tout');
  assert.ok(court.indexOf('K32 × 1') > 0 && court.indexOf('K32 × 1') < court.indexOf('K1  × 40'));
  assert.ok(court.split('\n').length < 15);
  assert.equal(long.match(/À VÉRIFIER K1 /g).length, 40);
});
