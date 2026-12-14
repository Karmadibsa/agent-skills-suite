/* Comparateur, installation et lecture progressive. Le volume est isolé dans sculpture.js. */
(() => {
  'use strict';

  const root = document.documentElement;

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
