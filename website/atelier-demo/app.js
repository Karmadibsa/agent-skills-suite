(function () {
  var data = window.ATELIER_DEMO || [], main = document.getElementById('contenu'),
      index = document.getElementById('index'), q = document.getElementById('q'),
      statut = document.getElementById('statut');
  var hauteur = { 'nav-laterale-verticale': 520, 'nav-onglets-bas-mobile': 520, 'nav-overlay-plein-ecran': 520, 'nav-mega-menu': 460 };
  var blocs = {};

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { e.append(c); });
    return e;
  }

  var kinds = [];
  data.forEach(function (d) { if (kinds.indexOf(d.kind) < 0) kinds.push(d.kind); });
  kinds.forEach(function (kind) {
    main.append(el('h2', { id: 'k-' + kind }, [kind]));
    index.append(el('h2', {}, [kind]));
    data.filter(function (d) { return d.kind === kind; }).forEach(function (d) {
      var fiche = '../composants/' + d.slug + '/fiche.md';
      var iframe = el('iframe', { src: '../composants/' + d.slug + '/demo.html', loading: 'lazy', title: d.name });
      iframe.style.setProperty('--h', (hauteur[d.slug] || (d.kind === 'Navigations' ? 300 : 460)) + 'px');
      var copier = el('button', { type: 'button' }, ['Copier l’identifiant']);
      copier.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(d.slug);
        statut.textContent = 'Identifiant copié : ' + d.slug;
      });
      var etiquette = el('div', { class: 'etiquette' }, [
        el('strong', {}, [d.name]), el('span', {}, ['Famille : ' + d.kind]),
        el('code', {}, [d.slug]), el('a', { href: fiche, target: '_blank', rel: 'noopener' }, ['Fiche']), copier]);
      var bloc = el('section', { class: 'bloc', id: d.slug, tabindex: '0', 'aria-label': d.name + ', ' + d.kind }, [iframe, etiquette]);
      main.append(bloc);
      var lien = el('a', { href: '#' + d.slug }, [d.name]);
      index.append(lien);
      blocs[d.slug] = { bloc: bloc, lien: lien, texte: (d.name + ' ' + d.slug + ' ' + d.kind + ' ' + d.what).toLowerCase() };
    });
  });

  q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase(), n = 0;
    Object.keys(blocs).forEach(function (s) {
      var ok = !t || blocs[s].texte.indexOf(t) >= 0;
      blocs[s].bloc.hidden = blocs[s].lien.hidden = !ok;
      if (ok) n++;
    });
    statut.textContent = n + ' composant(s) affiché(s)';
  });
})();
