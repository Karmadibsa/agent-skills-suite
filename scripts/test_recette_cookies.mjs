// Recette des cookies jouée sur deux faux sites : un correct, un fautif.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

let serveur, port, dossier;
const page = (fautif) => `<!doctype html><html lang="fr"><meta charset="utf-8"><title>t</title>
<div id="b" hidden><button id="oui">Tout accepter</button><button id="non">Tout refuser</button></div><button id="gerer">Gérer les cookies</button>
<script>
const mesure = () => { document.cookie = 'mesure=VALEURSECRETE; max-age=9999999; path=/'; new Image().src = 'http://localhost:${'${port}'}/pixel'; };
const choix = localStorage.getItem('choix');
const b = document.getElementById('b'); b.hidden = !!choix;
if (${fautif} || choix === 'oui') mesure();
oui.onclick = () => { localStorage.setItem('choix', 'oui'); b.hidden = true; mesure(); };
non.onclick = () => { ${fautif ? '' : "localStorage.setItem('choix', 'non'); document.cookie = 'mesure=; max-age=0; path=/';"} b.hidden = true; };
gerer.onclick = () => { b.hidden = false; };
</script></html>`;
const jouer = (chemin, ...plus) => new Promise((ok) => execFile(process.execPath,
  ['skills/legal-compliance/assets/recette-cookies.mjs', `http://127.0.0.1:${port}${chemin}`, '--refuser', '#non', '--accepter', '#oui', ...(plus.includes('--sans-rouvrir') ? [] : ['--rouvrir', '#gerer']), '--attente', '150', ...plus],
  (e, sortie, err) => ok({ code: e ? e.code : 0, sortie: sortie + err })));

before(async () => {
  dossier = await mkdtemp(join(tmpdir(), 'cookies-'));
  serveur = createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(q.url === '/pixel' ? '' : page(q.url === '/fautif').replaceAll('${port}', port)); });
  await new Promise((ok) => serveur.listen(0, ok));
  port = serveur.address().port;
});
after(() => serveur.close());

test('site correct : rien avant accord, retrait effectif', async () => {
  const json = join(dossier, 'bon.json');
  const r = await jouer('/bon', '--exempts', 'choix', '--json', json);
  assert.equal(r.code, 0, r.sortie);
  const texte = await readFile(json, 'utf8'), d = JSON.parse(texte);
  assert.deepEqual(d.etats.avant.cookies, []);
  assert.deepEqual(d.etats.accord.cookies.map((c) => c.nom), ['mesure']);
  assert.deepEqual(d.etats.accord.tiers, ['localhost']);
  assert.deepEqual(d.etats.retrait.cookies, []);
  assert.deepEqual(d.non_fait, []);
  assert.ok(!texte.includes('VALEURSECRETE'));
});
test('site fautif : traceur avant le choix et refus oublié', async () => {
  const r = await jouer('/fautif');
  assert.equal(r.code, 1, r.sortie);
  assert.match(r.sortie, /Avant tout choix : « mesure »/);
  assert.match(r.sortie, /Avant tout choix : « localhost »/);
  assert.match(r.sortie, /redemandé juste après un refus/);
});
test('étape non jouée : code 2, jamais un succès muet', async () => {
  const r = await jouer('/bon', '--exempts', 'choix', '--sans-rouvrir');
  assert.equal(r.code, 2, r.sortie);
  assert.match(r.sortie, /NON FAIT {2}retrait/);
});
