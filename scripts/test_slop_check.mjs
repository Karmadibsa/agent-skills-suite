/* Tests du détecteur visuel : signaux S11, S22, S34 et S35 (skill ux-ui-design, fiche 15).
   Usage : node --test scripts/test_slop_check.mjs   (Playwright et Chrome ou Chromium requis) */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const SCRIPT = resolve('skills/ux-ui-design/scripts/slop_check.mjs');
const CODE = resolve('skills/ux-ui-design/scripts/code_check.mjs');
let dir;
const run = (script, args) => new Promise((done) => execFile(process.execPath, [script, ...args], (e, out, err) => done({ code: e ? e.code : 0, out, err })));
async function signals(name, body, css = '', type = 'vitrine') {
  const page = join(dir, `${name}.html`);
  const json = join(dir, `${name}.json`);
  await writeFile(page, `<!doctype html><html lang="fr"><meta charset="utf-8"><title>t</title><style>body{margin:0;font:16px Georgia}h1{font-size:64px}h2{font-size:40px}${css}</style><body>${body}</body></html>`);
  const r = await run(SCRIPT, [page, '--type', type, '--widths', '1440', '--no-dark', '--json', json]);
  assert.notEqual(r.code, 2, r.err);
  return Object.fromEntries(JSON.parse(await readFile(json, 'utf8'))[0].findings.map((f) => [f.id, f.sev]));
}
before(async () => { dir = await mkdtemp(join(tmpdir(), 'slop-')); });
after(() => rm(dir, { recursive: true, force: true }));

const mots = (n) => Array.from({ length: n }, (_, i) => `mot${i}`).join(' ');
const boutons = (n) => '<button>Choisir</button>'.repeat(n);

test('page interchangeable : les signes réunis donnent un signal fort', { concurrency: true }, async () => {
  const sec = (n) => `<section><p class="k">[0${n}] Section</p><h2>Titre <span>pâle</span></h2><p>Texte.</p></section>`;
  const s = await signals('interchangeable', `<main><section class="h"><h1>Titre centré</h1></section>${sec(1)}${sec(2)}${sec(3)}<p class="m">Un</p><p class="m">Deux</p></main>`,
    'body{background:#080d10;color:#fff}.h{text-align:center}h2 span{color:#9aa8b0}.k,.m{font:700 14px "Courier New",monospace;color:#eab86b}');
  assert.equal(s.interchangeable, 'fort');
  assert.equal(s.kicker, 'fort');
  assert.equal(s['chasse-fixe'], 'à vérifier');
});

test('page sobre : aucun des nouveaux signaux', async () => {
  const s = await signals('sobre', `<main><h1>Réparer un vélo</h1><p>${mots(30)}</p><button>Réserver</button><pre>npm test</pre><h2>Tarifs</h2><p>Lire <code>README</code></p></main>`);
  for (const id of ['interchangeable', 'premier-ecran', 'chasse-fixe', 'kicker']) assert.equal(s[id], undefined, id);
});

test('premier écran : texte et commandes en excès', async () => {
  const [deux, un, produit, plusBas] = [
    await signals('charge', `<main><h1>Titre</h1><p>${mots(90)}</p>${boutons(6)}</main>`),
    await signals('commandes', `<main><h1>Titre</h1><p>${mots(20)}</p>${boutons(6)}</main>`),
    await signals('produit', `<main><h1>Titre</h1><p>${mots(90)}</p>${boutons(6)}</main>`, '', 'produit'),
    await signals('plus-bas', `<main><h1>Titre</h1><div style="height:1200px"></div><p>${mots(90)}</p>${boutons(6)}</main>`),
  ];
  assert.equal(deux['premier-ecran'], 'à vérifier');
  assert.equal(un['premier-ecran'], 'à vérifier');
  assert.equal(produit['premier-ecran'], undefined);
  assert.equal(plusBas['premier-ecran'], undefined);
});

test('cartes : page tout en cadres signalée, liste à filets et tableau à déplacer non', async () => {
  const bloc = (n, extra = '') => Array.from({ length: n }, (_, i) => `<div class="c" ${extra}><h3>Séance ${i}</h3><p>${mots(12)}</p></div>`).join('');
  const css = '.c{border:1px solid #bbb;padding:16px;margin:12px;min-height:80px}.l{border-bottom:1px solid #bbb;padding:16px;min-height:80px}';
  const [tout, dedans, liste, kanban] = [
    await signals('cartes', `<main><h1>Semaine</h1>${bloc(9)}</main>`, css, 'outil'),
    await signals('imbriquees', `<main><h1>Semaine</h1><p>${mots(80)}</p><div class="c">${bloc(3)}</div></main>`, css, 'outil'),
    await signals('liste', `<main><h1>Semaine</h1>${bloc(9).replaceAll('class="c"', 'class="l"')}</main>`, css, 'outil'),
    await signals('kanban', `<main><h1>Semaine</h1>${bloc(9, 'draggable="true"')}</main>`, css, 'outil'),
  ];
  assert.equal(tout.cartes, 'fort');
  assert.equal(tout['cartes-imbriquees'], undefined);
  assert.equal(dedans['cartes-imbriquees'], 'fort');
  for (const s of [liste, kanban]) { assert.equal(s.cartes, undefined); assert.equal(s['cartes-imbriquees'], undefined); }
});

test('lueur : halo de couleur signalé, ombre très foncée teintée acceptée', async () => {
  const page = `<main><h1>Séance</h1><div class="b"><p>${mots(30)}</p></div></main>`;
  const ombre = (c) => `.b{background:#fff;padding:24px;box-shadow:0 20px 48px ${c}}`;
  assert.equal((await signals('halo', page, ombre('rgb(90 60 255 / .4)'), 'outil')).lueur, 'fort');
  assert.equal((await signals('ombre', page, ombre('rgb(20 50 58 / .3)'), 'outil')).lueur, undefined);
});

test('code_check annonce les constats tus par slop-ok', async () => {
  const css = join(dir, 'x.css');
  await writeFile(css, 'a { transition: transform 900ms ease-in; /* slop-ok: essai */ }\n@media (prefers-reduced-motion: reduce) { * { transition: none; } }\n');
  const r = await run(CODE, [css]);
  assert.match(r.out, /constat\(s\) tus par « slop-ok »/);
});
