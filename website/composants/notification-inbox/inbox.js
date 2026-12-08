/* Boîte de réception : lu/non lu, archivage clavier (R / E), navigation aux flèches et glissé tactile. */
(() => {
  const INITIAL = [
    { id: '1', day: "Aujourd'hui", title: 'Devis #418 validé par Claire', meta: 'Il y a 18 min · Projet Atelier', unread: true, archived: false },
    { id: '2', day: "Aujourd'hui", title: '2 commentaires sur le dossier Export', meta: 'Il y a 1 h · Relance requise', unread: true, archived: false },
    { id: '3', day: 'Hier', title: 'Import clients terminé (142 lignes)', meta: 'Hier à 17 h 20 · Aucun rejet', unread: true, archived: false },
    { id: '4', day: 'Hier', title: 'Sauvegarde hebdomadaire vérifiée', meta: 'Hier à 09 h 05 · Système', unread: false, archived: false },
  ];

  document.querySelectorAll('[data-inbox]').forEach((root) => {
    const groupsEl = root.querySelector('[data-groups]');
    const emptyEl = root.querySelector('[data-empty]');
    const badgeEl = root.querySelector('[data-unread-count]');
    const liveEl = root.querySelector('[data-live]');
    const resetBtn = root.querySelector('[data-reset]');
    const tabs = [...root.querySelectorAll('[data-filter]')];

    let items = INITIAL.map((it) => ({ ...it }));
    let filter = 'all';

    const announce = (msg) => { liveEl.textContent = msg; };

    const toggleRead = (it) => {
      it.unread = !it.unread;
      announce(`${it.title} marquée ${it.unread ? 'non lue' : 'lue'}.`);
      render();
    };

    const archive = (it) => {
      it.archived = true;
      it.unread = false;
      announce(`${it.title} archivée.`);
      render();
    };

    const render = () => {
      const active = items.filter((it) => !it.archived);
      const unreadTotal = active.filter((it) => it.unread).length;
      badgeEl.textContent = `${unreadTotal} non lue${unreadTotal > 1 ? 's' : ''}`;

      const visible = filter === 'unread' ? active.filter((it) => it.unread) : active;
      groupsEl.innerHTML = '';

      if (!visible.length) {
        groupsEl.hidden = true;
        emptyEl.hidden = false;
        return;
      }
      groupsEl.hidden = false;
      emptyEl.hidden = true;

      const byDay = new Map();
      visible.forEach((it) => {
        if (!byDay.has(it.day)) byDay.set(it.day, []);
        byDay.get(it.day).push(it);
      });

      byDay.forEach((listItems, day) => {
        const block = document.createElement('div');
        const heading = document.createElement('p');
        heading.className = 'ib-day';
        heading.textContent = day;
        const ul = document.createElement('ul');
        ul.className = 'ib-list';

        listItems.forEach((it) => {
          const li = document.createElement('li');
          li.className = 'ib-row' + (it.unread ? ' is-unread' : '');
          li.tabIndex = 0;
          li.dataset.id = it.id;

          const dot = document.createElement('span');
          dot.className = 'ib-dot';
          dot.setAttribute('aria-hidden', 'true');

          const main = document.createElement('div');
          main.className = 'ib-main';
          const t = document.createElement('span');
          t.className = 'ib-item-title';
          t.textContent = it.title;
          const m = document.createElement('span');
          m.className = 'ib-item-meta';
          m.textContent = it.meta;
          main.append(t, m);

          const acts = document.createElement('div');
          acts.className = 'ib-actions';

          const readBtn = document.createElement('button');
          readBtn.type = 'button';
          readBtn.className = 'ib-act';
          readBtn.textContent = it.unread ? 'Marquer lu' : 'Non lu';
          readBtn.addEventListener('click', () => toggleRead(it));

          const archBtn = document.createElement('button');
          archBtn.type = 'button';
          archBtn.className = 'ib-act';
          archBtn.textContent = 'Archiver';
          archBtn.addEventListener('click', () => archive(it));

          acts.append(readBtn, archBtn);
          li.append(dot, main, acts);

          li.addEventListener('keydown', (e) => {
            if (e.target !== li) return;
            if (e.key === 'r' || e.key === 'R') { e.preventDefault(); toggleRead(it); }
            else if (e.key === 'e' || e.key === 'E') { e.preventDefault(); archive(it); }
            else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              const rows = [...groupsEl.querySelectorAll('.ib-row')];
              const idx = rows.indexOf(li);
              const next = rows[idx + (e.key === 'ArrowDown' ? 1 : -1)];
              if (next) next.focus();
            }
          });

          let startX = 0;
          let dragging = false;
          li.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            dragging = true;
          }, { passive: true });
          li.addEventListener('touchmove', (e) => {
            if (!dragging) return;
            const dx = Math.min(0, e.touches[0].clientX - startX);
            if (dx < -8) li.style.transform = `translateX(${dx}px)`;
          }, { passive: true });
          li.addEventListener('touchend', (e) => {
            if (!dragging) return;
            dragging = false;
            const dx = e.changedTouches[0].clientX - startX;
            li.style.transform = '';
            if (dx < -56) archive(it);
          });

          ul.append(li);
        });

        block.append(heading, ul);
        groupsEl.append(block);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        filter = tab.dataset.filter;
        tabs.forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
        render();
      });
    });

    resetBtn.addEventListener('click', () => {
      items = INITIAL.map((it) => ({ ...it }));
      filter = 'all';
      tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
      announce('Notifications réinitialisées.');
      render();
    });

    render();
  });
})();
