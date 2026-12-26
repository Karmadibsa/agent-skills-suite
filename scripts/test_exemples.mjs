import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { chromium } from 'playwright';

// Le brouillon est servi en http : ouvert en file://, Chromium ne relit pas toujours sessionStorage après un
// rechargement (mesuré sur GitHub le 26 décembre 2026 : 19 pertes sur 581, contre 0 sur 580 en http).
const brouillon=await readFile(new URL('../skills/ux-forms-navigation/assets/exemples/brouillon.html',import.meta.url));
const serveur=createServer((req,res)=>{ res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}); res.end(brouillon); });
await new Promise(r=>serveur.listen(0,'127.0.0.1',r));
const adresse=`http://127.0.0.1:${serveur.address().port}/`;

const browser=await chromium.launch(process.env.SMOKE_CHANNEL ? {channel:process.env.SMOKE_CHANNEL} : {});
try {
  for(const reducedMotion of ['reduce','no-preference']){
    const errors=[];
    const ouvrirPage=async offline=>{
      const p=await browser.newPage({offline,reducedMotion,viewport:{width:320,height:760}});
      p.setDefaultTimeout(4500);
      p.on('pageerror',e=>errors.push(e.message));
      p.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
      return p;
    };
    const horsLigne=await ouvrirPage(true);
    let page=horsLigne;
    const open=async (skill,file)=>{
      await page.goto(new URL('../skills/'+skill+'/assets/exemples/'+file+'.html',import.meta.url).href);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    };
    const press=selector=>page.locator(selector).press('Enter');
    await open('ux-component-library','decision');
    await press('summary');
    assert.equal(await page.locator('ol li:visible').count(),2);
    await press('#non');
    assert.deepEqual(await page.locator('ul span').allTextContents(),['Photographies','Photographies']);
    await press('#reset');
    await press('#oui');
    assert.deepEqual(await page.locator('ul span').allTextContents(),['Affiches','Affiches']);
    assert.ok(await page.locator('#etat').evaluate(n=>n===document.activeElement));

    page=await ouvrirPage(false);
    page.on('request',r=>{ if(!r.url().startsWith(adresse)) errors.push('appel externe : '+r.url()); });
    await page.goto(adresse);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    await press('.primary');
    assert.equal(await page.getAttribute('#titre','aria-invalid'),'true');
    await page.fill('#titre','La rentrée des ateliers');
    await page.reload();
    assert.equal(await page.inputValue('#titre'),'La rentrée des ateliers');
    await page.selectOption('#simulation','lent');
    await press('.primary');
    await press('#annuler');
    assert.match(await page.textContent('#etat'),/annulé/);
    await page.selectOption('#simulation','panne');
    await press('.primary');
    await page.locator('#annuler').waitFor({state:'hidden'});
    assert.match(await page.textContent('#erreur'),/indisponible/);
    assert.equal(await page.inputValue('#titre'),'La rentrée des ateliers');
    await page.selectOption('#simulation','ok');
    await press('.primary');
    await page.locator('#annuler').waitFor({state:'hidden'});
    await page.reload();
    assert.equal(await page.inputValue('#titre'),'');
    await page.close();
    page=horsLigne;

    await open('ux-motion-design','interruption');
    const continuity=await page.evaluate(()=>{
      const a=position({start:0,duration:900,x:0,v:0,end:2},380);
      const b=position({...a,start:380,duration:900,end:1},380);
      return a.x===b.x && a.v===b.v && b.v!==0;
    });
    assert.ok(continuity);
    await press('.actions button:last-child');
    if(reducedMotion==='reduce') assert.equal(await page.textContent('#etat'),'Arrêt en C.');
    await press('.actions button:nth-child(2)');
    await press('#toggle');
    assert.equal(await page.locator('button:disabled').count(),3);
    await press('#toggle');
    await press('.actions button:first-child');
    await page.waitForFunction(()=>document.querySelector('#etat').textContent==='Arrêt en A.');

    await open('ux-component-library','trace-waterfall');
    assert.equal(await page.locator('#liste .step').count(),4);
    await press('#liste .step:first-child .step-btn');
    assert.equal(await page.locator('.step-detail:visible').count(),1);
    await press('#mode-clean');
    assert.ok(await page.evaluate(()=>document.body.classList.contains('is-clean')));
    assert.equal(await page.locator('.track:visible').count(),0);
    await page.selectOption('#scenario','erreur');
    assert.equal(await page.locator('#liste .step').count(),2);
    await page.selectOption('#scenario','vide');
    assert.ok(await page.locator('#vide').isVisible());

    assert.deepEqual(errors,[]);
    console.log('Décision, brouillon, interruption et trace-waterfall au clavier · 320 px · '+reducedMotion);
    await page.close();
  }
} finally { await browser.close(); serveur.close(); }
