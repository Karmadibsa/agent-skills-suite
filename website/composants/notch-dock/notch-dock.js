/* Dock latéral en encoche (notch dock) — sans dépendance.
   Initialise chaque [data-notch-dock] avec effet loupe (courbe en cloche),
   arrondis inversés, navigation clavier et bulle détachée.
   Options (attributs) :
   - data-side="left|right" (côté d'ancrage, défaut "left")
   - data-mag="1.32" (facteur d'agrandissement max, <= 1.01 désactive l'effet loupe)
   - data-range="132" (portée de la courbe en cloche, en px)
   - data-satellite="true|false" (affiche ou masque la bulle détachée) */
(() => {
  const PHONE = matchMedia('(max-width: 560px)');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const SCRUB_THRESHOLD = 8;

  const bell = (d, range) => (d >= range ? 0 : (1 + Math.cos((Math.PI * d) / range)) / 2);

  function initNotchDock(wrap) {
    const notch = wrap.querySelector('.nd-notch');
    if (!notch) return;

    const items = [...notch.querySelectorAll('.nd-item')];
    if (!items.length) return;

    const satellite = wrap.querySelector('.nd-satellite');
    const tip = document.createElement('div');
    tip.className = 'nd-tip';
    tip.setAttribute('aria-hidden', 'true');
    document.body.append(tip);

    let pointerPos = null;
    let activeIndex = -1;
    let touch = null;
    let suppressUntil = 0;
    let raf = 0;
    let last = 0;

    const state = items.map((el) => ({ el, scale: 1, target: 1 }));
    items.forEach((el, i) => {
      el.tabIndex = i === 0 || el.getAttribute('aria-current') === 'page' ? 0 : -1;
    });
    const hasCurrent = items.some((el) => el.getAttribute('aria-current') === 'page');
    if (!hasCurrent) items[0].setAttribute('aria-current', 'page');

    const magFactor = () => {
      const v = Number(wrap.dataset.mag);
      return Number.isFinite(v) && v >= 1 ? v : 1.32;
    };
    const range = () => {
      const v = Number(wrap.dataset.range);
      return Number.isFinite(v) && v > 20 ? v : 132;
    };
    const isPhone = () => PHONE.matches;
    const isRight = () => wrap.dataset.side === 'right';

    function restCoord(i) {
      const nRect = notch.getBoundingClientRect();
      const cs = getComputedStyle(notch);
      const padStart = isPhone() ? parseFloat(cs.paddingLeft) : parseFloat(cs.paddingTop);
      const padEnd = isPhone() ? parseFloat(cs.paddingRight) : parseFloat(cs.paddingBottom);
      const span = (isPhone() ? nRect.width : nRect.height) - padStart - padEnd;
      const step = span / items.length;
      return padStart + step * (i + 0.5);
    }

    function relativePointer(clientX, clientY) {
      const r = notch.getBoundingClientRect();
      return isPhone() ? clientX - r.left : clientY - r.top;
    }

    function update() {
      const reduced = REDUCED.matches;
      const mag = magFactor();
      const r = range();
      let best = -1;
      let bestD = Infinity;

      state.forEach((it, i) => {
        if (pointerPos === null || mag <= 1.01) {
          it.target = 1;
          if (pointerPos !== null) {
            const d = Math.abs(pointerPos - restCoord(i));
            if (d < bestD) { bestD = d; best = i; }
          }
          return;
        }
        const d = Math.abs(pointerPos - restCoord(i));
        if (d < bestD) { bestD = d; best = i; }
        it.target = reduced ? 1 : 1 + (mag - 1) * bell(d, r);
      });

      const hitSpan = (parseFloat(getComputedStyle(items[0]).height) || 42) * 0.72;
      const active = pointerPos !== null && bestD <= hitSpan ? best : -1;
      state.forEach((it, i) => {
        it.el.dataset.active = String(i === active);
      });
      activeIndex = active;

      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      const dt = Math.min(48, now - last);
      last = now;
      const k = 1 - Math.exp(-dt / 55);
      let moving = false;

      const sign = isPhone() ? 0 : (isRight() ? -1 : 1);
      for (const it of state) {
        const diff = it.target - it.scale;
        if (Math.abs(diff) < 0.005) {
          it.scale = it.target;
        } else {
          it.scale += diff * k;
          moving = true;
        }
        if (Math.abs(it.scale - 1) < 0.005) {
          it.el.style.transform = '';
        } else {
          const push = (it.scale - 1) * 14;
          const tf = isPhone()
            ? `translateY(${-push.toFixed(2)}px) scale(${it.scale.toFixed(3)})`
            : `translateX(${(sign * push).toFixed(2)}px) scale(${it.scale.toFixed(3)})`;
          it.el.style.transform = tf;
        }
      }

      placeTip();
      raf = moving ? requestAnimationFrame(tick) : 0;
    }

    function placeTip() {
      const it = state[activeIndex];
      if (!it) {
        tip.dataset.visible = 'false';
        return;
      }
      const r = it.el.getBoundingClientRect();
      tip.textContent = it.el.getAttribute('aria-label') || '';
      if (isPhone()) {
        const clampedLeft = Math.min(Math.max(r.left + r.width / 2, 56), innerWidth - 56);
        tip.style.left = `${clampedLeft}px`;
        tip.style.top = `${Math.max(12, r.top - 10)}px`;
        tip.style.right = 'auto';
      } else if (isRight()) {
        tip.style.left = 'auto';
        tip.style.right = `${Math.max(12, innerWidth - r.left + 12)}px`;
        tip.style.top = `${r.top + r.height / 2}px`;
      } else {
        tip.style.right = 'auto';
        tip.style.left = `${r.right + 12}px`;
        tip.style.top = `${r.top + r.height / 2}px`;
      }
      tip.dataset.visible = 'true';
    }

    function selectItem(el) {
      items.forEach((btn, idx) => {
        const on = btn === el;
        if (on) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
        btn.tabIndex = on ? 0 : -1;
        if (on) state[idx].el = btn;
      });
      wrap.dispatchEvent(new CustomEvent('notchdock:select', {
        bubbles: true,
        detail: { id: el.dataset.id || '', label: el.getAttribute('aria-label') || '' },
      }));
    }

    items.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.isTrusted && performance.now() < suppressUntil) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        selectItem(btn);
      });
    });

    if (satellite) {
      satellite.addEventListener('click', () => {
        const next = satellite.getAttribute('aria-pressed') !== 'true';
        satellite.setAttribute('aria-pressed', String(next));
        wrap.dispatchEvent(new CustomEvent('notchdock:satellite', {
          bubbles: true,
          detail: { pressed: next, label: satellite.getAttribute('aria-label') || '' },
        }));
      });
    }

    notch.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerPos = relativePointer(e.clientX, e.clientY);
      update();
    });

    notch.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      const f = document.activeElement;
      if (notch.contains(f) && f.matches(':focus-visible')) followFocus(f);
      else {
        pointerPos = null;
        update();
      }
    });

    notch.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        touch = { id: e.pointerId, x: e.clientX, y: e.clientY, scrubbing: false };
      }
    });

    notch.addEventListener('pointermove', (e) => {
      if (!touch || e.pointerId !== touch.id) return;
      if (!touch.scrubbing && Math.hypot(e.clientX - touch.x, e.clientY - touch.y) > SCRUB_THRESHOLD) {
        touch.scrubbing = true;
        try { notch.setPointerCapture(e.pointerId); } catch {}
      }
      if (touch.scrubbing) {
        pointerPos = relativePointer(e.clientX, e.clientY);
        update();
      }
    });

    const endTouch = (e, cancelled) => {
      if (!touch || e.pointerId !== touch.id) return;
      const wasScrubbing = touch.scrubbing;
      touch = null;
      if (wasScrubbing) {
        const target = state[activeIndex]?.el;
        if (!cancelled && target) target.click();
        suppressUntil = performance.now() + 400;
      }
      pointerPos = null;
      update();
    };
    notch.addEventListener('pointerup', (e) => endTouch(e, false));
    notch.addEventListener('pointercancel', (e) => endTouch(e, true));

    function followFocus(el) {
      const i = items.indexOf(el);
      if (i < 0) return;
      pointerPos = restCoord(i);
      update();
    }

    notch.addEventListener('focusin', (e) => {
      const idx = items.indexOf(e.target);
      if (idx < 0) return;
      items.forEach((btn, i) => { btn.tabIndex = i === idx ? 0 : -1; });
      if (e.target.matches(':focus-visible')) followFocus(e.target);
    });

    notch.addEventListener('focusout', (e) => {
      if (!notch.contains(e.relatedTarget)) {
        pointerPos = null;
        update();
      }
    });

    notch.addEventListener('keydown', (e) => {
      const i = items.indexOf(document.activeElement);
      if (i < 0) return;
      const n = items.length;
      const map = isPhone()
        ? { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }
        : { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 };
      const next = map[e.key];
      if (next === undefined) return;
      e.preventDefault();
      items[next].focus();
    });

    const mo = new MutationObserver(() => {
      placeTip();
      if (pointerPos !== null) update();
    });
    mo.observe(wrap, { attributes: true, attributeFilter: ['data-side', 'data-mag', 'data-satellite', 'data-surface', 'style'] });

    window.addEventListener('ass:customize', () => {
      placeTip();
      if (pointerPos !== null) update();
    });
    PHONE.addEventListener('change', () => { pointerPos = null; update(); });
    REDUCED.addEventListener('change', update);
    addEventListener('resize', placeTip);
  }

  document.querySelectorAll('[data-notch-dock]').forEach(initNotchDock);
})();
