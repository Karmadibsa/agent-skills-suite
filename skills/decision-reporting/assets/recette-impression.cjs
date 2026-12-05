// Recette d'impression du gabarit one-pager (skill decision-reporting).
// Usage : node recette-impression.cjs <one-pager.html> <dossier-de-sortie> [chemin vers node_modules/playwright]
// Contrôles : une page A4 au PDF (clair et sombre), impression toujours claire, aucun mot de la liste noire,
// chaque chiffre avec statut et source, aucune erreur console, aucune requête réseau, débordement volontaire détecté.
// Code de sortie 0 = RECETTE OK. Demande Chrome installé (channel chrome).
const path = require('path');
const fs = require('fs');
const [file, out = '.', pwPath = 'playwright'] = process.argv.slice(2);
const { chromium } = require(pwPath);

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const url = 'file:///' + path.resolve(file).replace(/\\/g, '/');
  const results = [];
  const errors = [];
  const external = [];
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, colorScheme: scheme });
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('request', (r) => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.goto(url);
    await page.screenshot({ path: path.join(out, `ecran-${scheme}.png`), fullPage: true });
    results.push({ mode: 'écran ' + scheme, audit: await page.evaluate(() => window.onePagerAudit()), bandeau: await page.textContent('#audit') });
    await page.emulateMedia({ media: 'print' });
    const auditPrint = await page.evaluate(() => window.onePagerAudit());
    await page.screenshot({ path: path.join(out, `impression-${scheme}.png`), fullPage: true });
    const pdfPath = path.join(out, `one-pager-${scheme}.pdf`);
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pdf = fs.readFileSync(pdfPath, 'latin1');
    const pages = (pdf.match(/\/Type\s*\/Page(?!s)/g) || []).length;
    const bg = await page.evaluate(() => getComputedStyle(document.querySelector('.page')).backgroundColor);
    results.push({ mode: 'impression ' + scheme, audit: auditPrint, pagesPdf: pages, fondPage: bg });
    await page.close();
  }
  // Débordement volontaire : la recette doit le détecter
  const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
  await page.goto(url);
  await page.evaluate(() => { const s = document.querySelector('section'); for (let i = 0; i < 6; i++) document.getElementById('page').insertBefore(s.cloneNode(true), s); });
  await page.emulateMedia({ media: 'print' });
  const overflowPdf = path.join(out, 'debordement.pdf');
  await page.pdf({ path: overflowPdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
  const overflowPages = (fs.readFileSync(overflowPdf, 'latin1').match(/\/Type\s*\/Page(?!s)/g) || []).length;
  results.push({ mode: 'débordement volontaire', audit: await page.evaluate(() => window.onePagerAudit()), pagesPdf: overflowPages });
  await browser.close();
  console.log(JSON.stringify({ results, errors, external }, null, 2));
  const ok = results.slice(0, 4).every((r) => r.audit.fitsOnePage && !r.audit.forbiddenFound.length && !r.audit.unsourced.length && (r.pagesPdf ?? 1) === 1 && (!r.fondPage || r.fondPage === 'rgb(255, 255, 255)'))
    && !errors.length && !external.length && overflowPages > 1 && !results[4].audit.fitsOnePage;
  console.log(ok ? 'RECETTE OK' : 'RECETTE EN ÉCHEC');
  process.exit(ok ? 0 : 1);
})();
