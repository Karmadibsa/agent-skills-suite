/** Contrôles K31 à K36 de code_check.mjs : chaque défaut est vu, chaque forme correcte est laissée tranquille. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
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
