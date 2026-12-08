/* Agent Skills Suite — vitrine vivante Galerie Startup (Porte 6).
   Animations exclusivement sur transform/opacity/scaleX, entièrement désactivées sous prefers-reduced-motion. */
(() => {
  'use strict';

  const root = document.documentElement;
  const sp = new URLSearchParams(location.search);
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2100);
  }

  /* ---------- Thème Sombre (défaut) / Clair + synchro cockpit iframe ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }
  function syncThemeUI() {
    const t = currentTheme();
    if (themeBtn) {
      themeBtn.setAttribute('data-mode', t);
      themeBtn.setAttribute('aria-label', t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
      themeBtn.hidden = false;
    }
    const frame = document.getElementById('ck-frame');
    if (frame && frame.src) {
      const u = new URL(frame.src, location.href);
      u.searchParams.set('theme', t);
      if (frame.src !== u.href) frame.src = u.href;
    }
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ass-theme', next); } catch (_) {}
      syncThemeUI();
    });
    syncThemeUI();
  }

  /* ---------- 1. Rideau d'ouverture startup (1 fois/session, sans bouton Passer visible) ---------- */
  const curtain = document.getElementById('intro-curtain');
  const introCounter = document.getElementById('intro-counter');
  const introDemos = document.getElementById('intro-demos');
  const introBar = document.getElementById('intro-bar-fill');
  const introReady = document.getElementById('intro-ready');
  let introTimer = null;
  let readyTimer = null;

  function finishIntro() {
    if (!curtain) return;
    clearTimeout(introTimer);
    clearTimeout(readyTimer);
    curtain.classList.add('is-leaving');
    document.body.classList.remove('is-intro-active');
    try { sessionStorage.setItem('gal-intro-seen', '1'); } catch (_) {}
    setTimeout(() => {
      curtain.classList.add('is-done');
      startHeroCount();
    }, 560);
  }

  function playIntro() {
    if (!curtain || reducedMotion || sp.get('nointro') === '1') {
      if (curtain) curtain.classList.add('is-done');
      document.body.classList.remove('is-intro-active');
      startHeroCount();
      return;
    }
    introReady.textContent = '';
    curtain.classList.remove('is-done', 'is-leaving');
    document.body.classList.add('is-intro-active');
    introBar.style.transform = 'scaleX(0.05)';
    requestAnimationFrame(() => requestAnimationFrame(() => { introBar.style.transform = 'scaleX(1)'; }));

    const t0 = performance.now();
    function step(now) {
      const k = Math.min(1, (now - t0) / 1180);
      introCounter.textContent = String(Math.round(k * 24)).padStart(2, '0');
      introDemos.textContent = String(Math.round(k * 73)).padStart(2, '0');
      if (k < 1 && !curtain.classList.contains('is-leaving')) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    readyTimer = setTimeout(() => { introReady.textContent = 'ATELIER CALIBRÉ · PRÊT.'; }, 1220);
    introTimer = setTimeout(finishIntro, 1880);
  }

  if (curtain) {
    curtain.addEventListener('click', finishIntro);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !curtain.classList.contains('is-done')) finishIntro();
    });
  }
  const replayBtn = document.getElementById('replay-intro');
  if (replayBtn) replayBtn.addEventListener('click', playIntro);

  /* ---------- 2. Compteurs animés (number-ticker) ---------- */
  const countEls = [...document.querySelectorAll('[data-count]')];
  let heroCounted = false;
  function startHeroCount() {
    if (heroCounted) return;
    heroCounted = true;
    countEls.forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      el.setAttribute('aria-label', String(target));
      if (reducedMotion || sp.get('noticker') === '1') {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const dur = 850;
      function tick(now) {
        const k = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = String(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(tick);
        else el.textContent = String(target);
      }
      requestAnimationFrame(tick);
    });
  }

  const seen = (() => { try { return sessionStorage.getItem('gal-intro-seen') === '1'; } catch (_) { return false; } })();
  if (sp.get('intro') === '1' || (!seen && sp.get('nointro') !== '1')) playIntro();
  else startHeroCount();

  /* ---------- 3. Mot qui tourne dans le titre ([penser / vérifier / chercher / structurer / douter]) ---------- */
  const rotSlot = document.getElementById('hero-rot');
  if (rotSlot && !reducedMotion) {
    const words = (rotSlot.dataset.rotate || 'penser').split(',').map((w) => w.trim()).filter(Boolean);
    let idx = 0;
    if (words.length > 1) {
      setInterval(() => {
        if (document.hidden) return;
        const old = rotSlot.querySelector('.rot-word');
        if (!old) return;
        idx = (idx + 1) % words.length;
        old.classList.remove('is-in');
        old.classList.add('is-out');
        setTimeout(() => {
          old.textContent = words[idx];
          old.classList.remove('is-out');
          old.style.transform = 'translateY(28%)';
          void old.offsetWidth;
          old.style.transform = '';
          old.classList.add('is-in');
        }, 210);
      }, 2500);
    }
  }

  /* ---------- 4. TL;DR en défilement horizontal épinglé (pinned-horizontal-scroll) ---------- */
  const pinCarouselMQ = window.matchMedia('(max-width: 960px), (prefers-reduced-motion: reduce)');
  const tldrPin = document.querySelector('[data-pinned]');
  const tldrTrack = document.getElementById('tldr-track');
  const tldrSticky = tldrPin ? tldrPin.querySelector('.tldr-sticky') : null;
  const tldrViewport = tldrPin ? tldrPin.querySelector('.tldr-viewport') : null;
  const tldrReadout = document.getElementById('tldr-step-readout');
  const tldrFill = document.getElementById('tldr-progress-fill');
  let tldrDistance = 0;

  function layoutPinned() {
    if (!tldrPin || !tldrTrack || !tldrSticky || !tldrViewport) return;
    const isCarousel = pinCarouselMQ.matches;
    tldrPin.classList.toggle('is-carousel', isCarousel);
    if (isCarousel) {
      tldrPin.style.height = '';
      tldrTrack.style.transform = '';
      if (tldrFill) tldrFill.style.transform = 'scaleX(1)';
      if (tldrReadout) tldrReadout.textContent = '04 ÉTAPES';
      return;
    }
    tldrDistance = Math.max(0, tldrTrack.scrollWidth - tldrViewport.clientWidth);
    tldrPin.style.height = `${tldrSticky.clientHeight + tldrDistance + 120}px`;
    updatePinned();
  }

  function updatePinned() {
    if (!tldrPin || pinCarouselMQ.matches) return;
    const scrolled = Math.max(0, Math.min(tldrDistance, 64 - tldrPin.getBoundingClientRect().top));
    tldrTrack.style.transform = `translate3d(${-scrolled}px, 0, 0)`;
    const p = tldrDistance > 0 ? scrolled / tldrDistance : 0;
    if (tldrFill) tldrFill.style.transform = `scaleX(${(0.25 + p * 0.75).toFixed(3)})`;
    const step = Math.min(4, Math.max(1, Math.floor(p * 3.99) + 1));
    if (tldrReadout) tldrReadout.textContent = `${String(step).padStart(2, '0')} / 04`;
  }

  /* ---------- 5. Onglets accessibles (Démo & Installation) ---------- */
  function setupTabs(list) {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    function select(i, focus) {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panels[k]) panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
      if (!reducedMotion && panels[i]) triggerFlagsIn(panels[i]);
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i, false));
      t.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });
    list.hidden = false;
    select(0, false);
  }
  document.querySelectorAll('[role="tablist"]').forEach(setupTabs);

  /* ---------- 6. Erreurs rouges / garde-fous déclenchés au défilement ---------- */
  function triggerFlagsIn(scope) {
    const items = [...scope.querySelectorAll('[data-scroll-flags] li')];
    items.forEach((li, idx) => {
      if (reducedMotion) {
        li.classList.add('is-flagged');
        return;
      }
      setTimeout(() => li.classList.add('is-flagged'), idx * 140);
    });
  }

  const demoSec = document.getElementById('demo');
  if (demoSec) {
    if (reducedMotion) {
      triggerFlagsIn(demoSec);
    } else {
      const demoIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const visiblePanel = demoSec.querySelector('[role="tabpanel"]:not([hidden])');
            if (visiblePanel) triggerFlagsIn(visiblePanel);
          }
        });
      }, { threshold: 0.25 });
      demoIO.observe(demoSec);
    }
  }

  /* ---------- 7. Cockpit contextualisé des composants live ---------- */
  const cockpitData = {
    'waterfall-chart': {
      name: 'Cascade d’écarts (Waterfall chart)',
      crumb: 'Trésorerie (Cascade)',
      q: "« D'où vient cet écart entre le solde de départ et le solde final ? »"
    },
    'treemap-drill': {
      name: 'Carte proportionnelle navigable (Treemap)',
      crumb: 'Budget annuel (Treemap)',
      q: '« Quel poste pèse le plus dans le budget, et comment creuser sans tout surcharger ? »'
    },
    'what-if-slider': {
      name: 'Simulateur à curseur (« Et si… »)',
      crumb: 'Simulateur « Et si… »',
      q: '« Que change ce réglage tout de suite face à la référence initiale ? »'
    },
    'version-diff': {
      name: 'Comparateur de versions (Version Diff)',
      crumb: 'Comparateur v2.4 (Diff)',
      q: '« Qu’est-ce qui a été ajouté ou supprimé exactement entre deux états ? »'
    },
    'semantic-zoom-timeline': {
      name: 'Frise à zoom sémantique',
      crumb: 'Feuille de route (Frise)',
      q: '« Comment lire trois ans de jalons puis zoomer sur une semaine sans bruit ? »'
    },
    'kanban-board': {
      name: 'Tableau Kanban accessible',
      crumb: 'Production (Kanban)',
      q: '« Où bloquent les tâches en cours et comment déplacer une carte uniquement au clavier ? »'
    }
  };
  let activeCockpitSlug = 'waterfall-chart';
  const ckFrame = document.getElementById('ck-frame');
  const ckName = document.getElementById('ck-name');
  const ckQ = document.getElementById('ck-q');
  const ckCrumb = document.getElementById('ck-crumb');
  const ckLibLink = document.getElementById('ck-lib-link');
  const ckCopyBtn = document.getElementById('ck-copy');

  document.querySelectorAll('[data-ck]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.ck;
      const meta = cockpitData[slug];
      if (!meta) return;
      activeCockpitSlug = slug;
      document.querySelectorAll('[data-ck]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      if (ckName) ckName.textContent = meta.name;
      if (ckQ) ckQ.textContent = meta.q;
      if (ckCrumb) ckCrumb.textContent = meta.crumb;
      if (ckLibLink) ckLibLink.href = `composants/#${slug}`;
      if (ckFrame) ckFrame.src = `composants/${slug}/demo.html?theme=${currentTheme()}`;
    });
  });
  if (ckCopyBtn) {
    ckCopyBtn.addEventListener('click', () => {
      const prompt = `Intègre le composant « ${activeCockpitSlug} » issu de website/composants/${activeCockpitSlug}/ avec ux-component-library, branché sur les jetons CSS --ui-* du projet.`;
      copyText(prompt).then(() => toast(`Prompt de ${activeCockpitSlug} copié`), () => toast('Copie impossible'));
    });
  }

  /* ---------- 8. Copie presse-papiers ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy'));
    });
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    const targetId = btn.getAttribute('data-copy-target');
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const txt = targetId ? (document.getElementById(targetId)?.textContent || '').trim() : btn.getAttribute('data-copy');
      copyText(txt).then(
        () => toast(targetId ? 'Prompt copié dans le presse-papiers' : 'Commande copiée'),
        () => toast('Copie impossible : sélectionnez le texte à la main')
      );
    });
  });

  /* ---------- 9. Profil projet interactif (Légère / Standard / Stricte) ---------- */
  const profSeg = document.querySelector('.profile-text .seg');
  if (profSeg) {
    const radios = [...profSeg.querySelectorAll('[role="radio"]')];
    const descs = document.querySelectorAll('[data-level-desc]');
    const levelLabel = document.getElementById('profile-level');
    const names = { legere: 'légère', standard: 'standard', stricte: 'stricte' };
    function setLevel(i, focus) {
      const lvl = radios[i].dataset.level;
      radios.forEach((r, k) => {
        r.setAttribute('aria-checked', k === i ? 'true' : 'false');
        r.tabIndex = k === i ? 0 : -1;
      });
      descs.forEach((d) => d.classList.toggle('is-on', d.dataset.levelDesc === lvl));
      if (levelLabel) levelLabel.textContent = names[lvl];
      if (focus) radios[i].focus();
    }
    radios.forEach((r, i) => {
      r.addEventListener('click', () => setLevel(i, false));
      r.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setLevel((i + 1) % radios.length, true); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setLevel((i - 1 + radios.length) % radios.length, true); }
      });
    });
    profSeg.parentElement.hidden = false;
    profSeg.hidden = false;
    setLevel(1, false);
  }

  /* ---------- 10. Mode prompts 24 skills (Installé vs ChatGPT / Gemini web) ---------- */
  const modeWrap = document.querySelector('.prompt-mode');
  if (modeWrap) {
    const modeRadios = [...modeWrap.querySelectorAll('[role="radio"]')];
    const modeHint = modeWrap.querySelector('[data-mode-hint]');
    const pres = [...document.querySelectorAll('#skills .prompt-full')];
    pres.forEach((pre) => { pre.dataset.installed = pre.textContent; });
    function setMode(i, focus) {
      const mode = modeRadios[i].dataset.mode;
      modeRadios.forEach((r, k) => {
        r.setAttribute('aria-checked', k === i ? 'true' : 'false');
        r.tabIndex = k === i ? 0 : -1;
      });
      pres.forEach((pre) => {
        const item = pre.closest('.track-item');
        const slug = item ? item.querySelector('.t-name').textContent.trim() : 'start-here';
        if (mode === 'web') {
          pre.textContent = `Lis https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/${slug}/SKILL.md et applique-le à ma demande ci-dessous :\n[Décris ton besoin et colle le contexte utile]`;
        } else {
          pre.textContent = pre.dataset.installed;
        }
      });
      if (modeHint) modeHint.textContent = mode === 'web'
        ? 'Mode sans installation : pointe directement vers le SKILL.md sur GitHub.'
        : 'Les prompts commencent par « Utilise le skill… ».';
      if (focus) modeRadios[i].focus();
    }
    modeRadios.forEach((r, i) => r.addEventListener('click', () => setMode(i, false)));
    modeWrap.hidden = false;
  }

  /* ---------- 11. Spotlight + Révélations GPU + Barre de lecture ---------- */
  if (finePointer) {
    document.querySelectorAll('.pole-col').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
      });
    });
  }

  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  if (reducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => revIO.observe(el));
  }

  function updateReadingBar() {
    if (reducedMotion) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = h > 0 ? Math.max(0, Math.min(1, window.scrollY / h)) : 0;
    root.style.setProperty('--page', ratio.toFixed(4));
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateReadingBar();
        updatePinned();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', () => { layoutPinned(); updateReadingBar(); });
  if (pinCarouselMQ.addEventListener) pinCarouselMQ.addEventListener('change', layoutPinned);
  layoutPinned();
  updateReadingBar();

  /* ---------- 12. Palette ⌘K ---------- */
  const cmdkDlg = document.getElementById('cmdk-dialog');
  const cmdkInput = document.getElementById('cmdk-input');
  const cmdkList = document.getElementById('cmdk-list');
  const cmdkItems = [
    { label: 'TL;DR : comment ça marche (scroll horizontal)', tag: 'ÉTAPES', run: () => document.getElementById('comment-ca-marche').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Même demande : erreurs relevées au scroll', tag: 'DÉMO', run: () => document.getElementById('demo').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Poste produit : 6 composants live en contexte', tag: 'COCKPIT', run: () => document.getElementById('composants').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Explorer les 73 composants autonomes', tag: 'PAGE', href: 'composants/' },
    { label: 'Lire le manuel vivant des connaissances + sources', tag: 'PAGE', href: 'connaissances/' },
    { label: 'Les 24 skills & prompts copiables', tag: 'CATALOGUE', run: () => document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Copier le prompt auto (one-shot)', tag: 'ACTION', run: () => document.getElementById('demarrer').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Rejouer l’animation d’ouverture', tag: 'MOTION', run: () => playIntro() }
  ];

  function renderCmdk() {
    if (!cmdkList) return;
    const q = (cmdkInput?.value || '').trim().toLowerCase();
    const res = cmdkItems.filter((it) => !q || it.label.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q));
    cmdkList.innerHTML = res.map((it, idx) => `<button type="button" class="cmdk-row" data-cmdk-idx="${idx}"><span>${it.label}</span><small>${it.tag}</small></button>`).join('');
    cmdkList.querySelectorAll('[data-cmdk-idx]').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const target = res[idx];
        cmdkDlg.close();
        if (target.href) location.href = target.href;
        else if (target.run) target.run();
      });
    });
  }
  function openCmdk() {
    if (!cmdkDlg) return;
    cmdkInput.value = '';
    renderCmdk();
    cmdkDlg.showModal();
    cmdkInput.focus();
  }
  const cmdkOpen = document.getElementById('cmdk-open');
  const cmdkClose = document.getElementById('cmdk-close');
  if (cmdkOpen) cmdkOpen.addEventListener('click', openCmdk);
  if (cmdkClose && cmdkDlg) cmdkClose.addEventListener('click', () => cmdkDlg.close());
  if (cmdkInput) cmdkInput.addEventListener('input', renderCmdk);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkDlg?.open) cmdkDlg.close(); else openCmdk();
    }
  });
})();
