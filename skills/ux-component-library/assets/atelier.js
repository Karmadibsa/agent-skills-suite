(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const plain = () => document.body.classList.contains('plain');
  const lens = document.querySelector('verre-optique');
  const controls = $('glass-controls');
  const sliders = [...controls.querySelectorAll('input')];
  if (!('filter' in lens.ctx)) {
    const blur = controls.elements.namedItem('blur');
    blur.disabled = true;
    blur.parentElement.hidden = true;
  }
  let fileRevision = 0;
  let hasPhoto = false;

  function sync() {
    sliders.forEach(input => {
      input.value = lens.getAttribute(input.name);
      input.nextElementSibling.value = input.value;
    });
    $('image-label').textContent = lens.hasAttribute('grid') ? 'Grille de contrôle' :
      hasPhoto ? 'Votre image' : 'Étude textile n° 01';
    lens.setAttribute('aria-label', $('image-label').textContent +
      (plain() ? '' : '. Déplacer la lentille avec les flèches ou les réglages de position.'));
    const options = sliders.map(input => input.name+'="'+input.value+'"').join(' ');
    $('snippet').value = '<verre-optique style="display:block;width:100%;max-width:720px" ' +
      'tabindex="0" role="group" aria-label="Lentille sur le tissu, déplacer avec les flèches" ' +
      options + '></verre-optique>\n<script defer src="verre-optique.js"><\/script>';
  }
  sync();
  $('snippet').onclick = () => $('snippet').select();
  $('source').onclick = () => {
    const link = document.createElement('a');
    link.download = 'verre-optique.js';
    link.href = URL.createObjectURL(new Blob([lens.constructor.source()],{type:'text/javascript'}));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  };
  lens.addEventListener('input', sync);
  controls.oninput = e => {
    lens.setAttribute(e.target.name, e.target.value);
    sync();
  };
  controls.onreset = () => {
    sliders.forEach(input => lens.setAttribute(input.name, input.defaultValue));
    queueMicrotask(sync);
  };
  $('grid').onclick = () => {
    $('grid').setAttribute('aria-pressed', lens.toggleAttribute('grid'));
    sync();
  };
  function replacePhoto(bitmap) {
    hasPhoto = !!bitmap;
    lens.setImage(bitmap);
    $('original').hidden = !hasPhoto;
    lens.removeAttribute('grid');
    $('grid').setAttribute('aria-pressed', 'false');
    $('file-status').textContent = hasPhoto ? 'Image recadrée sur cet appareil.' : 'Étude textile restaurée.';
    sync();
  }
  $('choose').onclick = () => $('photo').click();
  $('original').onclick = () => {
    fileRevision++;
    replacePhoto();
    $('choose').focus();
  };
  $('photo').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const revision = ++fileRevision;
    try {
      if (!['image/jpeg','image/webp','image/png','image/avif'].includes(file.type) || file.size > 12000000) throw Error();
      const bitmap = await createImageBitmap(file);
      try { if (revision === fileRevision) replacePhoto(bitmap); }
      finally { bitmap.close(); }
    } catch {
      if (revision === fileRevision) $('file-status').textContent = 'Image illisible. Essayez un JPEG ou PNG de moins de 12 Mo.';
    }
  };
  $('png').onclick = event => {
    // Surface bornée à 900 × 900. Le lien garde le geste réel, même après
    // un autre téléchargement. Aucun clic synthétique différé par toBlob.
    const link = event.currentTarget;
    try {
      lens.draw();
      const png = lens.canvas.toDataURL('image/png');
      if (!png.startsWith('data:image/png;base64,')) throw Error();
      link.href = png;
      setTimeout(() => { link.href = '#verre'; }, 0);
    } catch {
      event.preventDefault();
      $('file-status').textContent = 'Export impossible. Revenez au tissu puis réessayez.';
    }
  };

  // Le mois et la dernière intention déterminent ensemble le résultat.
  const statements = [
    [['Papier ivoire', 120], ['Reliure', 54], ['Deux passes d’encre', 78]],
    [['Calque naturel', 72], ['Assemblage', 45], ['Encre indigo', 28]],
  ];
  let timer;
  function show(state) {
    clearTimeout(timer);
    const rows = $('rows');
    rows.replaceChildren();
    rows.setAttribute('aria-busy', state === 'loading');
    $('period-label').textContent = $('period').value;
    $('retry').hidden = state !== 'error';
    const status = $('invoice-status');
    if (state === 'loading') {
      const bars = document.createElement('div');
      bars.className = 'skeleton';
      bars.setAttribute('aria-hidden', 'true');
      rows.append(bars);
      status.textContent = 'Lecture des factures…';
      timer = setTimeout(() => show('ready'), 2400);
    } else if (state === 'ready') {
      let total = 0;
      for (const [label, amount] of statements[$('period').selectedIndex]) {
        const row = document.createElement('div');
        row.className = 'entry';
        const price = document.createElement('b');
        price.textContent = amount + ' €';
        row.append(label, price);
        rows.append(row);
        total += amount;
      }
      status.textContent = '3 factures · Total de ' + total + ' €';
    } else {
      rows.textContent = state === 'empty' ? 'Aucune facture sur cette période.' : 'Le relevé est indisponible.';
      status.textContent = state === 'empty' ? 'Essayez un autre mois.' : 'Votre mois est conservé.';
    }
  }
  $('reload').onclick = $('period').onchange = () => show('loading');
  $('fail').onclick = () => show('error');
  $('empty').onclick = () => show('empty');
  $('retry').onclick = () => { $('reload').focus(); show('loading'); };
  show('ready');

  let faces = [];
  let active = -1;
  let motion;
  const paper = $('paper');
  const steps = $('steps');
  function turn(index, animate = true) {
    if (index === active || !faces[index]) return;
    const direction = index > active ? 1 : -1;
    active = index;
    motion?.cancel();
    const face = faces[index];
    for (const side of ['left','right']) {
      const blank = face[side] > Number($('pages').value);
      $(side).textContent = blank ? 'Blanche' : face[side];
      $(side).classList.toggle('blank', blank);
    }
    $('face').textContent = face.name;
    $('position').textContent = (index+1) + ' / ' + faces.length;
    $('prev').disabled = index === 0;
    $('next').disabled = index === faces.length-1;
    [...steps.children].forEach((el,i) => {
      if (i === index) el.setAttribute('aria-current','step');
      else el.removeAttribute('aria-current');
    });
    if (animate && !reduce.matches && !plain() && $('sheet').animate) {
      motion = $('sheet').animate([{transform:'translateX('+direction*10+'px)',opacity:.78},
        {transform:'none',opacity:1}], {duration:180,easing:'ease-out'});
    }
  }
  function go(index) {
    turn(index);
    const sticky = getComputedStyle(paper).position === 'sticky';
    if (sticky) steps.children[active].scrollIntoView({block:'start',behavior:'instant'});
    else paper.scrollIntoView({block:'nearest',behavior:'instant'});
    if (document.activeElement === document.body || document.activeElement.disabled) {
      $(index === 0 ? 'next' : 'prev').focus({preventScroll:true});
    }
  }
  function paginate() {
    const pages = Number($('pages').value);
    const size = 4*Math.ceil(pages/4);
    faces = [];
    active = -1;
    steps.replaceChildren();
    for (let i=0; i<size/4; i++) {
      const sheet = 'Feuille ' + (i+1);
      faces.push({name:sheet+' · recto',left:size-2*i,right:2*i+1},
        {name:sheet+' · verso',left:2*i+2,right:size-2*i-1});
    }
    faces.forEach((face,i) => {
      const block = document.createElement('article');
      const heading = document.createElement('h2');
      heading.textContent = face.name;
      const text = document.createElement('p');
      const number = n => n>pages ? 'blanche' : String(n);
      text.textContent = 'À gauche, page '+number(face.left)+'. À droite, page '+number(face.right)+'.';
      const note = document.createElement('p');
      note.textContent = i===0 ? pages+' pages sur '+size/4+' feuilles. '+(size === pages ? 'Aucune page blanche.' : 'Une page blanche en fin de cahier.') :
        i===faces.length-1 ? 'C’est la double page centrale. La pliure sépare les deux pages consécutives.' :
        i%2 ? 'Retournez la feuille sur son bord court pour lire cette face.' : 'Glissez cette feuille à l’intérieur de la précédente avant de plier.';
      const button = document.createElement('button');
      button.textContent = 'Voir cette face';
      button.onclick = () => go(i);
      block.append(heading,text,note,button);
      steps.append(block);
    });
    turn(0,false);
  }
  $('pages').onchange = paginate;
  $('prev').onclick = () => go(active-1);
  $('next').onclick = () => go(active+1);
  $('face').setAttribute('aria-live','polite');
  paginate();
  let ticking = false;
  function follow() {
    if ($('lecture').hidden || ticking || plain() || reduce.matches) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if ($('lecture').hidden || plain() || reduce.matches || getComputedStyle(paper).position !== 'sticky') return;
      const anchor = parseFloat(getComputedStyle(steps.firstChild).scrollMarginTop) + 32;
      const sections = [...steps.children];
      const i = sections.findLastIndex(el => el.getBoundingClientRect().top <= anchor);
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight-2;
      turn(end ? sections.length-1 : Math.max(0,i));
    });
  }
  window.addEventListener('scroll',follow,{passive:true});
  $('mode').onclick = () => {
    const minimal = document.body.classList.toggle('plain');
    $('mode').setAttribute('aria-pressed', minimal);
    lens.toggleAttribute('plain',minimal);
    lens.tabIndex = minimal ? -1 : 0;
    sync();
    $('lens-help').textContent = minimal ? 'Image seule, sans déformation. Désactivez la version sobre pour régler la lentille.' :
      'Déplacez la lentille sur le pli du tissu. Passez à la grille pour observer la courbure des lignes près du bord.';
    controls.hidden = minimal;
    motion?.cancel();
    follow();
  };
  function route(focus) {
    const id = ['verre','attente','lecture'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'verre';
    document.querySelectorAll('main > section').forEach(section => { section.hidden = section.id !== id; });
    document.querySelectorAll('nav a').forEach(a => {
      if (a.hash === '#'+id) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if (focus) document.querySelector('#'+id+' h1').focus({preventScroll:true});
    window.scrollTo(0,0);
    if (id === 'lecture') turn(0,false);
    if (focus && !reduce.matches && !plain()) {
      document.getElementById(id).animate?.([{opacity:.7,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
        {duration:180,easing:'ease-out'});
    }
  }
  window.addEventListener('hashchange',() => route(true));
  route(false);
})();
