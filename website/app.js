/* Comparateur Avant / Après, copie CLI/prompts, filtre des 26 skills et barre de progression. */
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

  /* ---------- Comparateur Avant / Après (onglets + rideau + côte à côte + lightbox) ---------- */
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

  /* ---------- Copie presse-papiers ---------- */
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

  /* ---------- Mode prompts 26 skills (Installé vs ChatGPT / Gemini web) ---------- */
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

  /* ---------- Filtrage des 26 skills (.track) ---------- */
  const skillFilterBtns = [...document.querySelectorAll('[data-skill-filter]')];
  const skillItems = [...document.querySelectorAll('#skills .track-item')];
  const skillFilterStatus = document.getElementById('skills-filter-status');
  function applySkillFilter(group) {
    let visible = 0;
    skillItems.forEach((li) => {
      const show = group === 'all'
        || (group === 'core' ? li.dataset.core === '1' : li.dataset.group === group);
      li.hidden = !show;
      if (show) visible++;
    });
    skillFilterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.skillFilter === group)));
    if (skillFilterStatus) {
      skillFilterStatus.textContent = group === 'all'
        ? `Les ${skillItems.length} skills affichés.`
        : `${visible} skill${visible > 1 ? 's' : ''} affiché${visible > 1 ? 's' : ''} sur ${skillItems.length}.`;
    }
  }
  if (skillFilterBtns.length && skillItems.length) {
    skillFilterBtns.forEach((btn) => btn.addEventListener('click', () => applySkillFilter(btn.dataset.skillFilter)));
    applySkillFilter('core');
  }

  /* ---------- Barre de progression ---------- */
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
