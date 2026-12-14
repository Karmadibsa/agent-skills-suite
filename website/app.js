/* Agent Skills Suite — Accueil court & dynamique (Galerie Startup).
   Fond réactif canvas, mot rotatif mesuré sans saut, comparateur réel Avant/Après,
   révélations fluides et échelonnées au scroll, coupées sous prefers-reduced-motion: reduce. */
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
    const ptr = { x: 0.5, y: 0.36, tx: 0.5, ty: 0.36 };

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
    });
    heroSec.addEventListener('pointerleave', () => {
      ptr.tx = 0.5;
      ptr.ty = 0.36;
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
  const skillCount = document.querySelectorAll('#skills .track-item').length;
  const introCounter = document.getElementById('intro-counter');
  const demoCount = Number(document.getElementById('demo-total')?.dataset.count);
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
    if (!curtain || reducedMotion() || sp.get('nointro') === '1' || sp.get('da')) {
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
      introCounter.textContent = String(Math.round(k * skillCount)).padStart(2, '0');
      introDemos.textContent = String(Math.round(k * demoCount)).padStart(2, '0');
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

  /* ---------- 5. Comparateur vrai Avant / Après (onglets + rideau + lightbox) ---------- */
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

  const viewBtns = [...document.querySelectorAll('[data-demo-view]')];
  function setDemoView(mode) {
    viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.demoView === mode)));
    document.querySelectorAll('[data-view-side]').forEach((el) => { el.hidden = mode !== 'side'; });
    document.querySelectorAll('[data-view-curtain]').forEach((el) => { el.hidden = mode !== 'curtain'; });
  }
  viewBtns.forEach((btn) => btn.addEventListener('click', () => setDemoView(btn.dataset.demoView)));

  document.querySelectorAll('.curtain-range').forEach((range) => {
    const stage = range.closest('.curtain-stage');
    range.addEventListener('input', () => {
      if (stage) stage.style.setProperty('--split', `${range.value}%`);
    });
  });

  const lightbox = document.getElementById('shot-lightbox');
  const lbImg = document.getElementById('shot-lb-img');
  const lbTitle = document.getElementById('shot-lb-title');
  const lbClose = document.getElementById('shot-lb-close');
  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lbImg || !lbTitle) return;
      lbImg.src = btn.dataset.lightboxSrc;
      lbImg.alt = btn.dataset.lightboxTitle || 'Capture complète';
      lbTitle.textContent = btn.dataset.lightboxTitle || 'Capture réelle';
      lightbox.showModal();
    });
  });
  if (lbClose && lightbox) lbClose.addEventListener('click', () => lightbox.close());

  /* ---------- 6. Constats au scroll ---------- */
  function triggerFlagsIn(scope) {
    const items = [...scope.querySelectorAll('[data-scroll-flags] li')];
    items.forEach((li, idx) => {
      if (reducedMotion()) {
        li.classList.add('is-flagged');
        return;
      }
      setTimeout(() => li.classList.add('is-flagged'), idx * 110);
    });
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
      }, { threshold: 0.18 });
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

  /* ---------- 8. Mode prompts 25 skills (Installé vs ChatGPT / Gemini web) ---------- */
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

  /* ---------- 9. Révélations GPU douces et échelonnées sur toute la page + barre de lecture ---------- */
  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  const staggerTargets = [...document.querySelectorAll('.layers li, .scale li, .pack-card, .track-item, .faq-list details')];

  function sweepVisibleOnScroll() {
    if (reducedMotion()) return;
    const limit = window.innerHeight * 0.98;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= limit) {
        el.classList.add('is-visible');
      }
    });
    let burst = 0;
    staggerTargets.forEach((el) => {
      if (el.getAttribute('data-stagger') === 'wait' && el.getBoundingClientRect().top <= limit) {
        el.style.setProperty('--stagger-delay', `${Math.min(180, burst * 36)}ms`);
        burst++;
        el.setAttribute('data-stagger', 'in');
      }
    });
  }

  if (reducedMotion()) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    staggerTargets.forEach((el) => el.setAttribute('data-stagger', 'in'));
  } else {
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add('is-visible');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -3% 0px' });
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) el.classList.add('is-visible');
      else revIO.observe(el);
    });

    const foldY = window.innerHeight * 0.96;
    const stagIO = new IntersectionObserver((entries) => {
      let burst = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) return;
        const delay = Math.min(180, burst * 36);
        burst++;
        entry.target.style.setProperty('--stagger-delay', `${delay}ms`);
        entry.target.setAttribute('data-stagger', 'in');
        stagIO.unobserve(entry.target);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -3% 0px' });

    staggerTargets.forEach((el) => {
      if (el.getBoundingClientRect().top > foldY) {
        el.setAttribute('data-stagger', 'wait');
        stagIO.observe(el);
      } else {
        el.setAttribute('data-stagger', 'in');
      }
    });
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
        sweepVisibleOnScroll();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', () => {
    updateReadingBar();
    sweepVisibleOnScroll();
  });
  updateReadingBar();
})();
