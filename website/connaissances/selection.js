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
    `${indent}— ${f.titre}${f.nomTechnique ? ` [${f.nomTechnique}]` : ''} (${f.nature !== 'conseil' ? 'principe non négociable' : 'conseil selon contexte'}, ${f.niveau})`,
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

  // Pour apprendre : la notion, ce qu'on en sait déjà, et ce qu'on attend de l'IA.
  const enSavoirPlus = (items, but) => {
    const seul = items.length === 1;
    return [
      but ? `Je veux ${but}. Explique-moi ces notions, dans cet ordre, puis dis-moi par quoi commencer dans mon projet.` : `Explique-moi cette notion et aide-moi à m’en servir : « ${items[0].titre} ».`,
      '', 'Mon projet : [décrivez-le en une phrase : ce que c’est, pour qui, sur téléphone ou ordinateur]',
      ...items.flatMap((f) => ['', seul ? 'Ce que je sais déjà :' : `## ${f.titre}`,
        ...(f.nomTechnique ? [`- Nom dans le métier : ${f.nomTechnique}`] : []), `- En bref : ${f.resume}`, ...(f.controle ? [`- La règle : ${f.controle.regle}`, `- À éviter : ${f.controle.eviter}`] : []),
        ...(f.tableau ? [`- ${f.tableau.caption || 'Repères'} : ${f.tableau.rows.map((r) => (/anglais/i.test(f.tableau.headers[1]) ? `${r[0]} (${r[1]})` : r[0])).join(', ')}.`] : []),
        `- Sources : ${(f.sources || []).map((s) => `${s.label} ${s.url}`).join(' ; ') || f.source}`]),
      '', 'Ce que j’attends de toi :',
      '1. Explique avec des mots simples, puis donne les noms exacts en français et en anglais pour que je puisse chercher et demander.',
      '2. Montre un bon et un mauvais exemple tirés de mon projet, pas un exemple général.',
      '3. Dis quand cette idée ne s’applique pas, ou devient gênante.',
      '4. Donne une vérification que je peux faire moi-même en cinq minutes.',
      '5. Ouvre les sources si tu le peux. Sépare ce qui est prouvé, ce qui est une habitude du métier et ce qui est ton avis. N’invente ni étude ni chiffre.',
      '6. Termine par trois questions sur mon projet, celles dont les réponses changeraient ton conseil.'
    ].join('\n');
  };

  return { lire, key, consigne:promptForLot, enSavoirPlus };
})();
