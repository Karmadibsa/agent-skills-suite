(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { calme, anime, copier, charger, creer } = window.site, SORTIE = 'cubic-bezier(.16,1,.3,1)', TRAJET = 'cubic-bezier(.65,0,.35,1)';
  const NOMS = ['Démarrer', 'Concevoir', 'Construire', 'Contrôler', 'Mettre en ligne', 'Présenter'];

  /* Copier */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copie]'); if (!b) return; const v = b.dataset.copie;
    if (!v) copier(b.previousElementSibling.textContent, b.previousElementSibling); else if (v[0] === '#') copier($(v).textContent, $(v), $(v).dataset.fait); else copier(v, $('code', b), 'Commande copiée. Collez-la dans votre terminal.');
  });
  // La demande d'un skill n'entre dans la page qu'à l'ouverture de sa ligne.
  $$('[data-p]').forEach((d) => d.addEventListener('toggle', () => { if (d.open && !$('.consigne', d)) d.append(creer('div', { class: 'consigne' }, creer('p', { text: d.dataset.p }), creer('button', { type: 'button', class: 'bouton petit', 'data-copie': '', text: 'Copier la demande' }))); }));

  /* Ouverture : dans le noir, le faisceau balaie l'équipe, s'élargit, puis suit le pointeur. */
  const cv = $('#scene'), appels = $('.appels'), hero = $('#ouverture');
  NOMS.forEach((n, i) => { const a = document.createElement('a'); a.href = '#equipe'; a.dataset.i = i; a.dataset.nom = n; a.setAttribute('aria-label', n); appels.append(a); });
  let scene = null, libre = false;
  const allumer = async () => {
  const taille = () => [cv.clientWidth, cv.clientHeight, devicePixelRatio || 1];
  const poser = (p) => { const [W, H] = taille(); p.forEach((q, i) => { appels.children[i].style.cssText = `left:${(q.x - q.demi) * W}px;width:${q.demi * 2 * W}px;top:${q.haut * H}px;height:${(q.bas - q.haut) * H}px`; }); };
  // La scène vit dans un Worker : elle ne peut pas ralentir la page.
  const w = new Worker('assets/site/scene.js'), toile = cv.transferControlToOffscreen();
  const xs = await new Promise((ok) => { w.onerror = () => ok(null); w.onmessage = ({ data: m }) => { if (m.places) poser(m.places); if ('pret' in m) ok(m.pret); }; w.postMessage({ cv: toile, opt: { vedette: 3, calme, haut: [3.3, 4.7] }, taille: taille() }, [toile]); });
  if (xs) scene = Object.fromEntries(['lumiere', 'final', 'placer', 'visible', 'viserEcran', 'saluer', 'cligner'].map((f) => [f, (...a) => w.postMessage({ f, a, taille: f === 'placer' ? taille() : null })])); else w.terminate();
  const plein = () => scene.lumiere({ but: [0.6, 1.2, 0.4], ouv: 0.43, force: 2.7, amb: 1.5 });
  if (scene) {
    if (calme) { scene.lumiere({ but: [0.6, 1.2, 0.4], ouv: 0.43, force: 2.7, amb: 1.5, net: 1 }); scene.final(); libre = true; }
    else {
      const g = xs[0], d = xs[4], pts = [[250, g, 0.13, 2.6], [650, g + (d - g) * 0.25, 0.13, 2.6], [950, g + (d - g) * 0.5, 0.13, 2.6], [1250, g + (d - g) * 0.75, 0.14, 2.6], [1550, d, 0.15, 2.6]];
      scene.lumiere({ but: [g, 1.2, 0.4], ouv: 0.13, force: 0, amb: 0.5, net: 1 });
      const t = pts.map(([q, x, o, f]) => setTimeout(() => scene.lumiere({ but: [x, 1.2, 0.4], ouv: o, force: f }), q));
      const fin = () => { if (libre) return; libre = true; t.forEach(clearTimeout); plein(); }; setTimeout(fin, 2150);
      hero.addEventListener('pointerdown', fin); addEventListener('keydown', fin, { once: true });
      // clignements : quelques-uns, puis plus rien
      [3200, 4300].forEach((q, k) => setTimeout(() => [k * 2, k + 3].forEach((i) => scene.cligner(i)), q));
    }
    // Jamais les deux images ensemble : la lumière s'éteint, puis la scène apparaît.
    const affiche = $('.affiche'); affiche.classList.add('eteint'); setTimeout(() => { affiche.hidden = true; cv.classList.add('pret'); }, calme ? 0 : 200);
    let rx; new ResizeObserver(() => { cancelAnimationFrame(rx); rx = requestAnimationFrame(() => { scene.placer(); if (calme) scene.final(); }); }).observe(cv);
    new IntersectionObserver(([e]) => scene.visible(e.isIntersecting && !document.hidden)).observe(hero);
    document.addEventListener('visibilitychange', () => scene.visible(!document.hidden && hero.getBoundingClientRect().bottom > 0));
    if (!calme && matchMedia('(hover: hover)').matches) {
      hero.addEventListener('pointermove', (e) => { if (!libre) return; const r = cv.getBoundingClientRect(); scene.viserEcran((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
      hero.addEventListener('pointerleave', () => libre && plein());
    }
    const salut = (e) => { const a = e.target.closest('a'); if (a && libre) scene.saluer(+a.dataset.i); };
    appels.addEventListener('pointerover', (e) => { if (!e.relatedTarget || !e.target.closest('a')?.contains(e.relatedTarget)) salut(e); }); appels.addEventListener('focusin', salut);
  }
  };
  /* L'image fixe s'affiche tout de suite ; la scène 3D la remplace une fois la page chargée et au repos.
     Sans vraie carte graphique, en mode économie de données ou sur un navigateur ancien, l'image fixe reste. */
  const repos = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  const preparer = () => repos(() => { if (!navigator.connection?.saveData && window.OffscreenCanvas && cv.transferControlToOffscreen) allumer().catch(() => {}); });
  if (document.readyState === 'complete') preparer(); else addEventListener('load', preparer);
  const mot = $('.mot'), lu = $('.lu');
  if (!calme) {
    $$('h1 .ligne').forEach((l, i) => anime(l, [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, delay: 80 + i * 90 }));
    // Un seul tour de mots, puis « vérifier » reste.
    const suite = ['douter', 'chercher', 'structurer', 'vérifier'], h = $('#titre'); h.setAttribute('aria-label', 'Votre IA code vite. Faites-la vérifier juste.');
    let i = 0; const tourne = () => {
      const neuf = document.createElement('span'), vieux = $('.lu', mot), l0 = mot.offsetWidth; neuf.className = 'lu'; neuf.textContent = suite[i]; mot.append(neuf); vieux.className = 'part'; const l1 = mot.offsetWidth;
      vieux.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-.7em) rotate(-5deg)', opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished.then(() => vieux.remove());
      neuf.animate([{ transform: 'translateY(.7em) rotate(5deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.34,1.4,.64,1)', fill: 'backwards', delay: 90 });
      mot.animate([{ marginRight: `${l0 - l1}px` }, { marginRight: 0 }], { duration: 320, easing: SORTIE });
      if (++i < suite.length) setTimeout(tourne, 780);
    }; setTimeout(tourne, 900);
  }

  /* Plateau : choisir un personnage change toute la scène. */
  const plateau = $('#equipe'), onglets = $$('[role=tab]'); let actif = 3;
  const choisir = (i, focus) => {
    const sens = Math.sign(i - actif); if (focus) onglets[i].focus();
    onglets.forEach((o, k) => { o.setAttribute('aria-selected', k === i); o.tabIndex = k === i ? 0 : -1; $('#p' + k).hidden = k !== i; });
    const p = $('#p' + i); plateau.style.setProperty('--fond', p.dataset.fond); if (!sens) return; actif = i;
    anime($('.portrait img', p), [{ transform: `translateX(${sens * 45}%) rotate(${sens * 12}deg)`, opacity: 0 }, { transform: `translateX(${sens * -3}%) rotate(${sens * -4}deg) scale(1.03,.96)`, opacity: 1, offset: 0.55 }, { transform: 'scale(.985,1.025)', offset: 0.78 }, { transform: 'none' }], { duration: 640 });
    anime($('.fiche', p), [{ transform: `translateX(${sens * 32}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 60 });
  };
  onglets.forEach((o, i) => { o.addEventListener('click', () => choisir(i)); o.addEventListener('keydown', (e) => { const k = { ArrowRight: (i + 1) % 6, ArrowLeft: (i + 5) % 6, Home: 0, End: 5 }[e.key]; if (k != null) { e.preventDefault(); choisir(k, true); } }); });
  appels.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) choisir(+a.dataset.i); });

  /* L'écran à réparer : un vrai formulaire, cassé pour de vrai. Chaque personnage répare un vrai défaut. */
  const aides = $$('#aides button'), bilan = $('#bilan'), tel = $('#tel'), tout = $('#tout'), form = $('form', tel), souci = $('#souci'), recu = $('#recu'), PRIX = 38; let nb = 1;
  const repare = (i) => aides[i].getAttribute('aria-pressed') === 'true', euros = () => `${nb * PRIX} €`, personnes = () => `${nb} personne${nb > 1 ? 's' : ''}`;
  const compte = () => {
    const n = aides.filter((_, i) => repare(i)).length; bilan.textContent = n === 6 ? 'Tout est réparé. Réservez, maintenant.' : n ? `${n} sur 6 réparé${n > 1 ? 's' : ''}` : 'Six choses à réparer'; tout.textContent = n === 6 ? 'Tout casser à nouveau' : 'Appeler tout le monde';
    $('#nb').textContent = personnes(); $('#total').textContent = repare(2) ? euros() : 'NaN €'; $('[type=submit]', form).textContent = repare(1) ? 'Réserver' : 'Soumettre';
  };
  // Celui qui peut aider se signale : il saute, sa carte s'allume et vient à l'écran sur téléphone.
  const appeler = (i, texte) => {
    souci.textContent = texte; souci.classList.toggle('sec', !repare(3)); anime(souci, [{ transform: 'translateX(-9px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 320 }); souci.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    aides.forEach((b, k) => b.classList.toggle('moi', k === i && !repare(k))); if (i == null) return; const b = aides[i], rangee = b.parentElement; sauter(b); if (rangee.scrollWidth > rangee.clientWidth) rangee.scrollTo({ left: b.offsetLeft - rangee.clientWidth / 2 + b.offsetWidth / 2, behavior: calme ? 'auto' : 'smooth' });
  };
  const sauter = (b) => anime(b, [{ transform: 'none' }, { transform: 'scale(1.1,.86)', offset: 0.18 }, { transform: 'translateY(-26px) scale(.94,1.08)', offset: 0.5 }, { transform: 'scale(1.06,.93)', offset: 0.8 }, { transform: 'none' }], { duration: 560, easing: 'ease-in-out', pseudoElement: '::before' });
  const regler = (b, ok) => {
    const el = $(`[data-f="${b.dataset.r}"]`, tel), voisins = b.dataset.r === '3' ? [] : [...form.children], av = voisins.map((v) => v.getBoundingClientRect().top);
    b.setAttribute('aria-pressed', ok); b.classList.remove('moi'); el?.classList.toggle('ok', ok); souci.textContent = ''; if (!recu.hidden) rouvrir(); compte();
    voisins.forEach((v, i) => { const d = av[i] - v.getBoundingClientRect().top; if (v !== el && Math.abs(d) > 1) anime(v, [{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 420, easing: TRAJET }); });
    if (!ok) return; sauter(b); if (el) anime(el, [{ transform: 'scale(.9) rotate(-2deg)', opacity: 0 }, { transform: 'scale(1.04) rotate(.6deg)', opacity: 1, offset: 0.6 }, { transform: 'none' }], { duration: 440 });
    if (b.dataset.r === '3') { souci.classList.remove('sec'); souci.textContent = 'Désormais, une erreur dit quoi corriger et garde votre saisie.'; }
  };
  const rouvrir = () => { recu.hidden = true; form.hidden = false; };
  aides.forEach((b) => { b.addEventListener('click', () => regler(b, b.getAttribute('aria-pressed') !== 'true')); });
  tout.addEventListener('click', () => { const reste = aides.filter((_, i) => !repare(i)); if (!reste.length) { form.reset(); nb = 1; return aides.forEach((b) => regler(b, false)); } reste.forEach((b, i) => setTimeout(() => b.getAttribute('aria-pressed') !== 'true' && regler(b, true), calme ? 0 : i * 170)); });
  $$('[data-p]', $('.nb')).forEach((b) => b.addEventListener('click', () => { nb = Math.min(8, Math.max(1, nb + +b.dataset.p)); compte(); if (!repare(2)) appeler(2, ''); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const champs = $$('.champs input', form).filter((c) => c.checkVisibility()), vides = champs.filter((c) => !c.value.trim()), mail = form.elements.mail;
    if (!repare(3)) { form.reset(); return appeler(3, 'Erreur 422 : unprocessable payload'); }
    if (vides.length) { const noms = vides.map((c) => c.previousElementSibling.textContent); appeler(repare(0) ? null : 0, vides.length > 1 ? `Il manque ${vides.length} réponses : ${noms.join(', ').toLowerCase()}.` : `Il manque une réponse : ${noms[0].toLowerCase()}.`); return vides[0].focus({ preventScroll: true }); }
    if (!mail.checkValidity()) { appeler(null, 'L’e-mail doit ressembler à prenom@exemple.fr.'); return mail.focus({ preventScroll: true }); }
    if (!repare(2)) return appeler(2, 'Impossible de réserver : le total vaut « NaN € ».');
    $('h3', recu).textContent = `C’est réservé, ${form.elements.prenom.value.trim()}`; $('p', recu).textContent = `Jeudi à 19 h, ${personnes()}, ${euros()}. Voilà ce que vos visiteurs devraient toujours vivre.`; form.hidden = true; recu.hidden = false; $('h3', recu).focus({ preventScroll: true });
    anime(recu, [{ clipPath: 'circle(0% at 50% 90%)' }, { clipPath: 'circle(150% at 50% 90%)' }], { duration: 620, easing: TRAJET });
  });
  $('#refaire').addEventListener('click', () => { form.reset(); nb = 1; souci.textContent = ''; compte(); rouvrir(); $$('.champs input', form).find((c) => c.checkVisibility()).focus({ preventScroll: true }); });

  // L'image des douze vignettes attend qu'on approche du mur.
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); $('.mur').classList.add('vu'); } }, { rootMargin: '500px' }).observe($('.mur'));

  /* Défilement : le faisceau s'ouvre sur l'équipe, le mur glisse. Réversible, rien ne bloque la page. */
  if (!calme) {
    const mur = $('.mur'), [r1, r2] = $$('.rang'), fin = $('.dodo'); let en = 0;
    const suivre = () => {
      en = 0; const H = innerHeight, a = plateau.getBoundingClientRect(), p = Math.min(1, Math.max(0, 1 - a.top / H));
      if (p < 1) { const e = 1 - Math.pow(1 - p, 2.2), x = 43 * (1 - e); plateau.style.clipPath = `polygon(${x}% 0, ${100 - x}% 0, 100% ${70 * (1 - e)}vh, 100% 100%, 0 100%, 0 ${70 * (1 - e)}vh)`; } else plateau.style.clipPath = '';
      const m = mur.getBoundingClientRect(); if (m.top < H && m.bottom > 0) { const q = (H - m.top) / (H + m.height); r1.style.transform = `translateX(${-q * 22}vw)`; r2.style.transform = `translateX(${q * 22}vw)`; }
    };
    const bientot = () => { if (!en && scrollY) en = requestAnimationFrame(suivre); };
    addEventListener('scroll', () => { if (!en) en = requestAnimationFrame(suivre); }, { passive: true }); addEventListener('resize', bientot);
    addEventListener('load', bientot); plateau.style.clipPath = 'polygon(43% 0, 57% 0, 100% 70vh, 100% 100%, 0 100%, 0 70vh)';
    new IntersectionObserver((es, o) => es.forEach((e) => { if (!e.isIntersecting) return; o.disconnect(); anime(fin, [{ transform: 'translateY(60%)' }, { transform: 'none' }], { duration: 700 }); }), { threshold: 0.2 }).observe(fin);
  }
})();
