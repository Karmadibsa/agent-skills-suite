import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const detector = fileURLToPath(new URL('../skills/ux-ui-design/scripts/code_check.mjs', import.meta.url));

test('K5 distingue durée et délai, sans couper les listes dans les fonctions', () => {
  const dir = mkdtempSync(join(tmpdir(), 'k5-'));
  const file = join(dir, 'motion.css');
  try {
    writeFileSync(file, `.plot {
      animation: sp-dot 260ms ease-out 520ms backwards;
      animation: graph 320ms steps(3, end) .52s backwards;
      transition: opacity .2s cubic-bezier(.5,0,.2,1) -.6s, transform var(--t, .42s) linear;
      animation-delay: -500ms, .7s;
      transition-duration: 100ms, 300ms;
      animation: slide .2s linear -2s;
      transition: opacity 120ms linear 800ms;
      animation: legend-560ms 110ms;
    }`);
    const result = JSON.parse(execFileSync(process.execPath, [detector, file, '--only', 'K5', '--json']));
    assert.deepEqual(result.findings.map((item) => item.line), [2, 3, 4, 5, 8]);
    const messages = result.findings.map((item) => item.message);
    assert.match(messages[0], /^Délai de départ de 520 ms/);
    assert.match(messages[1], /^Durée de 320 ms .*Délai de départ de 520 ms/);
    assert.match(messages[2], /^Durée de 420 ms\./);
    assert.match(messages[3], /^Délai de départ de 700 ms/);
    assert.match(messages[4], /^Délai de départ de 800 ms/);
  } finally {
    unlinkSync(file);
    rmdirSync(dir);
  }
});

test('K9 signale une animation sur ::before quand prefers-reduced-motion ne couvre que *', () => {
  const dir = mkdtempSync(join(tmpdir(), 'k9-'));
  const bad = join(dir, 'bad.css');
  const good = join(dir, 'good.css');
  try {
    writeFileSync(bad, `.btn::before { animation: shine 240ms ease-out; }\n@media (prefers-reduced-motion: reduce) { * { animation: none; } }`);
    writeFileSync(good, `.btn::before { animation: shine 240ms ease-out; }\n@media (prefers-reduced-motion: reduce) { *, *::before, *::after, ::backdrop { animation: none; } }`);
    const badRes = JSON.parse(execFileSync(process.execPath, [detector, bad, '--only', 'K9', '--json']));
    assert.equal(badRes.findings.length, 1);
    assert.equal(badRes.findings[0].id, 'K9');
    const goodRes = JSON.parse(execFileSync(process.execPath, [detector, good, '--only', 'K9', '--json']));
    assert.equal(goodRes.findings.length, 0);
  } finally {
    unlinkSync(bad);
    unlinkSync(good);
    rmdirSync(dir);
  }
});

test('Le gabarit page-liens-rencontre.html passe code_check sans constat', () => {
  const gabarit = fileURLToPath(new URL('../skills/ux-ui-design/assets/gabarits/page-liens-rencontre.html', import.meta.url));
  const result = JSON.parse(execFileSync(process.execPath, [detector, gabarit, '--json']));
  assert.deepEqual(result.findings, []);
});
