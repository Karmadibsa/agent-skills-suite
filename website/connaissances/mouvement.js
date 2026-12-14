// Démonstrations à la demande. Les commandes restent hors des éléments animés.
window.creerDemoMouvement = function (type, el) {
  const view = type === 'view';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = el('select', {'aria-label': 'Vitesse de la démonstration'},
    ...[['1','Normale'],['4','Ralenti ×4'],['0','Sans mouvement']].map(([value,text]) => el('option',{value,text})));
  const action = el('button', { type:'button', class:'know-copy-ia', text:view ? 'Ouvrir l’estampe' : 'Rejouer l’entrée' });
  const result = el('p', { class:'know-demo-foot', role:'status' });
  const print = el('div', { class:'print-sun', 'aria-hidden':'true' });
  const panels = view ? [
    el('strong',{text:'Marée basse'}),
    el('span',{text:'Linogravure · 2026'}),
    el('span',{text:'30 × 40 cm · Tirage de 25 exemplaires'})
  ] : [
    el('strong',{text:'À fleur d’eau'}),
    el('span',{text:'Du 6 au 24 juin'}),
    el('span',{text:'Galerie du Port, Sète'})
  ];
  const heading = el('span', {class:'print-label', text:view ? 'Collection · Estampes' : 'Exposition collective'});
  const copy = el('div',{class:'print-description'}, ...panels);
  const scene = el('div', {class:'print-scene '+(view?'print-view':'print-invite')},heading,print,copy);
  const controls = el('div',{class:'print-tools'},action,speed);
  let detail = false;
  let transition;
  let revision = 0;
  const scale = () => reduce.matches ? 0 : Number(speed.value);
  const canTransition = () => typeof document.startViewTransition === 'function';
  function describe() {
    speed.disabled = reduce.matches || (view && !canTransition());
    const timing = reduce.matches ? 'Mouvement réduit activé.' :
      view && !canTransition() ? 'Transition indisponible dans ce navigateur.' :
      !scale() ? 'Affichage immédiat.' : view ? 'Transition de '+(300*scale())+' ms.' :
      'Départs à 0, '+50*scale()+' et '+100*scale()+' ms. Fin à '+340*scale()+' ms.';
    result.textContent = (view ? (detail?'Fiche ouverte. ':'Collection. ') : '') + timing;
  }
  function display() {
    if (view) {
      scene.classList.toggle('is-detail',detail);
      heading.textContent = detail ? 'Estampe · 01' : 'Collection · Estampes';
      panels[2].hidden = !detail;
      action.textContent = detail ? 'Retour à la collection' : 'Ouvrir l’estampe';
    }
    describe();
  }
  function stop() {
    ++revision;
    transition?.skipTransition();
    transition = null;
    document.documentElement.removeAttribute('data-print-motion');
    copy.classList.remove('play');
  }
  function reset() { stop(); display(); }
  action.onclick = () => {
    stop();
    if (view) {
      detail = !detail;
      if (!canTransition() || !scale()) return display();
      const id = revision;
      document.documentElement.dataset.printMotion = speed.value;
      transition = document.startViewTransition(() => { if (id === revision) display(); });
      transition.finished.finally(() => { if (id === revision) reset(); });
    } else {
      if (scale()) {
        copy.style.setProperty('--pace',String(scale()));
        void copy.offsetWidth;
        copy.classList.add('play');
      }
      describe();
    }
  };
  speed.onchange = reset;
  reduce.addEventListener('change',reset);
  display();
  return el('aside',{class:'know-demo-card print-demo','aria-label':view?'Transition de vue':'Entrée en cascade'},
    scene,controls,result);
};
