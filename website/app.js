/* Agent Skills Suite — Accueil court & dynamique (Galerie Startup).
   Animations exclusivement sur propriétés GPU + transition fluide du mot rotatif sans saut,
   entièrement coupées sous prefers-reduced-motion: reduce. */
(() => {
  'use strict';

  const root = document.documentElement;
  const sp = new URLSearchParams(location.search);
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* ---------- Thème Sombre (défaut) / Clair ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }
  function syncThemeUI() {
    const t = currentTheme();
    if (themeBtn) {
      themeBtn.setAttribute('data-mode', t);
      themeBtn.setAttribute('aria-checked', String(t === 'dark'));
      themeBtn.setAttribute('aria-label', t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
      themeBtn.hidden = false;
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

  /* ---------- 1. Rideau d'ouverture startup (1 fois/session, Échap/clic) ---------- */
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

  /* ---------- 2. Compteurs animés ---------- */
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

  /* ---------- 3. Mot rotatif fluide avec largeur mesurée sans saut ---------- */
  const rotSlot = document.getElementById('hero-rot');
  if (rotSlot) {
    const words = (rotSlot.dataset.rotate || 'penser').split(',').map((w) => w.trim()).filter(Boolean);
    const sizer = rotSlot.querySelector('.rot-sizer');
    const wordEl = rotSlot.querySelector('.rot-word');
    let idx = 0;

    const measure = (w) => {
      if (!sizer) return;
      sizer.textContent = w;
      const wPx = Math.ceil(sizer.getBoundingClientRect().width);
      if (wPx > 0) rotSlot.style.width = `${wPx}px`;
    };
    measure(words[0]);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measure(words[idx]));
    }
    window.addEventListener('resize', () => measure(words[idx]));

    if (!reducedMotion && words.length > 1 && wordEl) {
      setInterval(() => {
        if (document.hidden) return;
        idx = (idx + 1) % words.length;
        const nextWord = words[idx];
        wordEl.classList.remove('is-in');
        wordEl.classList.add('is-out');
        measure(nextWord);
        setTimeout(() => {
          wordEl.textContent = nextWord;
          wordEl.classList.remove('is-out');
          wordEl.classList.add('is-enter');
          void wordEl.offsetWidth;
          wordEl.classList.remove('is-enter');
          wordEl.classList.add('is-in');
        }, 200);
      }, 2600);
    }
  }

  /* ---------- 4. Onglets accessibles (Avant / Après) ---------- */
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
      if (panels[i]) triggerFlagsIn(panels[i]);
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

  /* ---------- 5. Drapeaux d'erreur & tracé de la courbe au défilement ---------- */
  function triggerFlagsIn(scope) {
    const items = [...scope.querySelectorAll('[data-scroll-flags] li')];
    items.forEach((li, idx) => {
      if (reducedMotion) {
        li.classList.add('is-flagged');
        return;
      }
      setTimeout(() => li.classList.add('is-flagged'), idx * 130);
    });
    scope.querySelectorAll('.pane-after').forEach((p) => p.classList.add('is-flagged-anim'));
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
            demoIO.disconnect();
          }
        });
      }, { threshold: 0.22 });
      demoIO.observe(demoSec);
    }
  }

  /* ---------- 6. Copie presse-papiers ---------- */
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

  /* ---------- 7. Profil projet interactif ---------- */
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

  /* ---------- 8. Mode prompts 24 skills (Installé vs ChatGPT / Gemini web) ---------- */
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

  /* ---------- 9. Révélations GPU & barre de lecture ---------- */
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
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateReadingBar);
  updateReadingBar();
})();
