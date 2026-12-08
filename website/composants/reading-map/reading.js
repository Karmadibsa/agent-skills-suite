/* Sommaire qui suit la lecture : calcul à 230 mots/min et progression par section. */
(() => {
  const WORDS_PER_MIN = 230;

  document.querySelectorAll('[data-reading-map]').forEach((root) => {
    const reader = root.querySelector('[data-reader]');
    const toc = root.querySelector('[data-toc]');
    const remainingEl = root.querySelector('[data-remaining]');
    const mobileStat = root.querySelector('[data-global-stat]');
    const mobileToggle = root.querySelector('[data-mobile-toggle]');
    const headings = [...reader.querySelectorAll('h2[id]')];
    if (!headings.length) return;

    const countSectionWords = (startH2, nextH2) => {
      let words = (startH2.textContent || '').trim().split(/\s+/).length;
      let node = startH2.nextElementSibling;
      while (node && node !== nextH2) {
        words += (node.textContent || '').trim().split(/\s+/).filter(Boolean).length;
        node = node.nextElementSibling;
      }
      return words;
    };

    const sections = headings.map((h, i) => {
      const next = headings[i + 1] || null;
      const words = countSectionWords(h, next);
      const secSeconds = Math.max(15, Math.round((words / WORDS_PER_MIN) * 60));

      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'rm-link';
      link.href = `#${h.id}`;
      link.innerHTML = `<span class="rm-link-top"><span>${h.textContent}</span><span class="rm-link-time">${Math.max(1, Math.ceil(secSeconds / 60))} min</span></span>
        <span class="rm-bar" aria-hidden="true"><span class="rm-bar-fill"></span></span>`;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targetTop = h.offsetTop - 16;
        reader.scrollTo({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
        root.classList.remove('is-toc-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });

      li.append(link);
      toc.append(li);
      return {
        heading: h,
        next,
        link,
        fill: link.querySelector('.rm-bar-fill'),
        seconds: secSeconds,
      };
    });

    const totalSeconds = sections.reduce((acc, s) => acc + s.seconds, 0);

    const update = () => {
      const top = reader.scrollTop;
      const maxScroll = Math.max(1, reader.scrollHeight - reader.clientHeight);
      const globalRatio = Math.min(1, Math.max(0, top / maxScroll));

      let activeIdx = 0;
      sections.forEach((s, i) => {
        const startTop = s.heading.offsetTop - 24;
        const endTop = s.next ? s.next.offsetTop - 24 : reader.scrollHeight - reader.clientHeight + 24;
        const span = Math.max(1, endTop - startTop);
        const progress = Math.min(1, Math.max(0, (top + 28 - startTop) / span));
        s.fill.style.transform = `scaleX(${progress.toFixed(3)})`;
        if (top + 48 >= startTop) activeIdx = i;
      });

      sections.forEach((s, i) => {
        if (i === activeIdx) s.link.setAttribute('aria-current', 'location');
        else s.link.removeAttribute('aria-current');
      });

      const remSec = Math.max(0, Math.round(totalSeconds * (1 - globalRatio)));
      const remLabel = remSec < 30 ? 'Fin de lecture' : `~${Math.max(1, Math.ceil(remSec / 60))} min restantes`;
      remainingEl.textContent = remLabel;
      mobileStat.textContent = `${Math.round(globalRatio * 100)} % lu · ${remLabel}`;
    };

    reader.addEventListener('scroll', update, { passive: true });
    mobileToggle.addEventListener('click', () => {
      const open = root.classList.toggle('is-toc-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    update();
  });
})();
