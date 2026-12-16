// Le catalogue et le manuel partagent la même définition des consignes.
window.selectionConnaissances = (() => {
  const key = 'ass-knowledge-lot';
  function lire() {
    try {
      const ids = JSON.parse(localStorage.getItem(key));
      const fiches = window.CONNAISSANCES_FICHES;
      return [...new Set(Array.isArray(ids) ? ids : [])].map(id => fiches.find(f => f.id === id)).filter(Boolean);
    } catch { return []; }
  }
  const ficheBlock = (f, indent = '') => [
    `${indent}— ${f.titre} (${f.nature !== 'conseil' ? 'principe non négociable' : 'conseil selon contexte'}, ${f.niveau})`,
    `${indent}Règle : ${f.article[0]?.p || f.resume}`,
    f.article[1]?.p ? `${indent}Mise en œuvre : ${f.article[1].p}` : '',
    f.article[2]?.p ? `${indent}Limite à respecter : ${f.article[2].p}` : '',
    `${indent}Référence : ${f.skill.label} (${f.source})`
  ].filter(Boolean).join('\n');

  const promptForLot = (items) => {
    const p = items.filter((f) => f.nature !== 'conseil');
    const c = items.filter((f) => f.nature === 'conseil');
    return [
      'Vérifie ces connaissances sur l’interface en cours. Explique ce que tu as changé, testé ou laissé de côté.',
      ...(items.some(f => f.composant?.motion) ? ['Pour chaque mouvement choisi, applique la convention du projet. Si rien n’est décidé, propose une fois le geste et une alternative immédiate pour validation. Préserve le focus et respecte la réduction de mouvement.'] : []),
      ...(p.length ? ['', `Principes fondamentaux à respecter partout (${p.length}) :`, ...p.map((f) => ficheBlock(f, '  '))] : []),
      ...(c.length ? ['', `Conseils pratiques à appliquer si le contexte s'y prête (${c.length}) :`, ...c.map((f) => ficheBlock(f, '  '))] : []),
      '',
      'En cas de conflit, le niveau de preuve le plus solide (N1 > N2 > … > N6) l\'emporte.'
    ].join('\n');
  };

  return { lire, key, consigne:promptForLot };
})();
