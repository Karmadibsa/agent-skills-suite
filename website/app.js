/* Agent Skills Suite — Accueil court & dynamique (Galerie Startup).
   Fond réactif canvas, mot rotatif mesuré sans saut, démos Avant/Après interactives,
   entièrement coupés sous prefers-reduced-motion: reduce. */
(() => {
  'use strict';

  const root = document.documentElement;
  const sp = new URLSearchParams(location.search);
  const reducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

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

  /* ---------- 1. Fond réactif atelier (#hero-canvas) ---------- */
  const heroCanvas = document.getElementById('hero-canvas');
  const heroSec = document.getElementById('haut');
  if (heroCanvas && heroSec) {
    const ctx = heroCanvas.getContext('2d');
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let heroVisible = true;
    let raf = 0;
    const ptr = { x: 0.5, y: 0.36, tx: 0.5, ty: 0.36, active: false };

    function resizeCanvas() {
      const rect = heroSec.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cw = Math.max(1, Math.floor(rect.width));
      ch = Math.max(1, Math.floor(rect.height));
      heroCanvas.width = Math.floor(cw * dpr);
      heroCanvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion()) drawField(0);
    }

    function drawField(t) {
      if (!ctx || !cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);
      const isLight = root.getAttribute('data-theme') === 'light';

      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;
      const mx = ptr.x * cw;
      const my = ptr.y * ch;

      /* Halo doux réactif au pointeur */
      const rad = Math.max(260, Math.min(cw * 0.42, 480));
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, rad);
      if (isLight) {
        g.addColorStop(0, 'rgba(200, 35, 35, 0.11)');
        g.addColorStop(0.55, 'rgba(148, 86, 8, 0.05)');
        g.addColorStop(1, 'rgba(148, 86, 8, 0)');
      } else {
        g.addColorStop(0, 'rgba(234, 184, 107, 0.14)');
        g.addColorStop(0.55, 'rgba(200, 35, 35, 0.06)');
        g.addColorStop(1, 'rgba(234, 184, 107, 0)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cw, ch);

      /* Repères d'atelier réactifs aux nœuds de la grille */
      const step = 56;
      const cols = Math.ceil(cw / step) + 1;
      const rows = Math.ceil(ch / step) + 1;
      const offsetX = ((cw / 2) % step + step) % step;

      for (let r = 0; r < rows; r++) {
        const y = r * step;
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * step - step;
          const dist = Math.hypot(x - mx, y - my);
          const prox = Math.max(0, 1 - dist / 240);
          const wave = 0.5 + 0.5 * Math.sin(t * 0.0014 + c * 0.55 + r * 0.45);
          const alpha = (isLight ? 0.08 : 0.07) + prox * 0.34 + wave * 0.04;
          if (alpha < 0.08) continue;

          ctx.strokeStyle = prox > 0.28
            ? (isLight ? `rgba(200, 35, 35, ${alpha.toFixed(3)})` : `rgba(234, 184, 107, ${alpha.toFixed(3)})`)
            : (isLight ? `rgba(17, 22, 26, ${alpha.toFixed(3)})` : `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
          ctx.lineWidth = 1;
          const arm = 2.5 + prox * 3.5;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
      }
    }

    function frame(now) {
      if (!heroVisible || document.hidden || reducedMotion()) {
        raf = 0;
        return;
      }
      drawField(now);
      raf = requestAnimationFrame(frame);
    }

    function startField() {
      if (reducedMotion()) {
        drawField(0);
        return;
      }
      if (!raf && heroVisible && !document.hidden) raf = requestAnimationFrame(frame);
    }

    heroSec.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = heroSec.getBoundingClientRect();
      ptr.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
      ptr.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
      ptr.active = true;
    });
    heroSec.addEventListener('pointerleave', () => {
      ptr.tx = 0.5;
      ptr.ty = 0.36;
      ptr.active = false;
    });

    if ('IntersectionObserver' in window) {
      const heroIO = new IntersectionObserver((entries) => {
        heroVisible = Boolean(entries[0]?.isIntersecting);
        if (heroVisible) startField();
      }, { threshold: 0.02 });
      heroIO.observe(heroSec);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) startField();
    });
    window.addEventListener('ass:theme-change', () => {
      if (reducedMotion()) drawField(0);
    });
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    startField();
  }

  /* ---------- 2. Rideau d'ouverture startup (1 fois/session, Échap/clic) ---------- */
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
    if (!curtain || reducedMotion() || sp.get('nointro') === '1') {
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

  /* ---------- 3. Compteurs animés ---------- */
  const countEls = [...document.querySelectorAll('[data-count]')];
  let heroCounted = false;
  function startHeroCount() {
    if (heroCounted) return;
    heroCounted = true;
    countEls.forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      el.setAttribute('aria-label', String(target));
      if (reducedMotion() || sp.get('noticker') === '1') {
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

  /* ---------- 4. Mot rotatif fluide avec largeur mesurée sans saut ---------- */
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

    if (!reducedMotion() && words.length > 1 && wordEl) {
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

  /* ---------- 5. Onglets & contrôles interactifs Avant / Après ---------- */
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

  const DEMO_PERIODS = {
    '30j': {
      label: 'MRR net · 30 derniers jours',
      val: '42 800 €',
      delta: '↑ +12,4 % vs oct. · Cible 40 000 € dépassée',
      targetY: 32,
      targetText: 'Cible 40 k€',
      path: 'M6 76 L68 64 L130 68 L192 44 L254 30 L314 14',
      r1: '+6 400 €',
      r2: '+2 150 €',
      r3: '−950 €',
      alert: 'Seuil d\'alerte : agir si < 38 000 €'
    },
    '90j': {
      label: 'Revenus · 90 derniers jours',
      val: '124 500 €',
      delta: '↑ +18,1 % vs T2 · Cible 118 000 € dépassée',
      targetY: 38,
      targetText: 'Cible 118 k€',
      path: 'M6 78 L68 70 L130 58 L192 52 L254 34 L314 16',
      r1: '+18 900 €',
      r2: '+6 400 €',
      r3: '−2 700 €',
      alert: 'Seuil d\'alerte : agir si < 110 000 €'
    },
    '12m': {
      label: 'ARR cumulé · 12 derniers mois',
      val: '486 000 €',
      delta: '↑ +34,0 % sur 1 an · Cible 450 000 € dépassée',
      targetY: 28,
      targetText: 'Cible 450 k€',
      path: 'M6 82 L68 72 L130 60 L192 48 L254 32 L314 10',
      r1: '+74 200 €',
      r2: '+28 500 €',
      r3: '−11 400 €',
      alert: 'Seuil d\'alerte : agir si < 420 000 €'
    }
  };

  document.querySelectorAll('[data-demo-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = DEMO_PERIODS[btn.dataset.demoPeriod];
      if (!data) return;
      document.querySelectorAll('[data-demo-period]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      document.getElementById('demo-kpi-label').textContent = data.label;
      document.getElementById('demo-kpi-val').textContent = data.val;
      document.getElementById('demo-kpi-delta').textContent = data.delta;
      document.getElementById('demo-row-1').textContent = data.r1;
      document.getElementById('demo-row-2').textContent = data.r2;
      document.getElementById('demo-row-3').textContent = data.r3;
      document.getElementById('demo-kpi-alert').textContent = data.alert;

      const tLine = document.getElementById('demo-chart-target-line');
      const tTxt = document.getElementById('demo-chart-target-txt');
      const pEl = document.getElementById('demo-chart-path');
      if (tLine) { tLine.setAttribute('y1', String(data.targetY)); tLine.setAttribute('y2', String(data.targetY)); }
      if (tTxt) { tTxt.setAttribute('y', String(data.targetY - 9)); tTxt.textContent = data.targetText; }
      if (pEl) {
        pEl.setAttribute('d', data.path);
        const pane = pEl.closest('.pane-after');
        if (pane && !reducedMotion()) {
          pane.classList.remove('is-flagged-anim');
          void pEl.getBoundingClientRect();
          pane.classList.add('is-flagged-anim');
        }
      }
    });
  });

  document.querySelectorAll('[data-demo-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const annual = btn.dataset.demoBill === 'annual';
      document.querySelectorAll('[data-demo-bill]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const priceEl = document.getElementById('demo-price');
      const noteEl = document.getElementById('demo-bill-note');
      if (priceEl) priceEl.textContent = annual ? 'Plan Pro — 19 € / mois' : 'Plan Pro — 24 € / mois';
      if (noteEl) {
        noteEl.textContent = annual
          ? '228 € facturés par an · Exports illimités, historique 12 mois, résiliation en 1 clic.'
          : '24 € facturés chaque mois, sans engagement · Résiliation en 1 clic.';
      }
    });
  });

  const demoCtaBtn = document.getElementById('demo-cta-btn');
  if (demoCtaBtn) {
    demoCtaBtn.addEventListener('click', () => toast('Aperçu interactif : action claire nommée avant le clic'));
  }

  /* ---------- 6. Drapeaux d'erreur & tracé de la courbe au défilement ---------- */
  function triggerFlagsIn(scope) {
    const items = [...scope.querySelectorAll('[data-scroll-flags] li')];
    items.forEach((li, idx) => {
      if (reducedMotion()) {
        li.classList.add('is-flagged');
        return;
      }
      setTimeout(() => li.classList.add('is-flagged'), idx * 130);
    });
    scope.querySelectorAll('.pane-after').forEach((p) => p.classList.add('is-flagged-anim'));
  }

  const demoSec = document.getElementById('demo');
  if (demoSec) {
    if (reducedMotion()) {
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

  /* ---------- 7. Copie presse-papiers ---------- */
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
  if (reducedMotion()) {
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
    if (reducedMotion()) return;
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
