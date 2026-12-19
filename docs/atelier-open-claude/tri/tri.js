(() => {
  const CLE = "open-claude-tri-v1";
  const ITEMS = window.TRI_DATA.items;
  const LIBELLES = { oui: "Oui", mitige: "Mitigé", non: "Non" };
  // Libellés des boutons selon l'onglet : pour les références, on juge un type de composant, pas du code.
  const BOUTONS = {
    defaut: { oui: "Oui", mitige: "Mitigé, à adapter", non: "Non" },
    references: { oui: "Indispensable", mitige: "Utile parfois", non: "Pas pertinent" },
  };
  // Anciennes valeurs (première version de la page) converties.
  const ANCIEN = { match: "oui", adapter: "mitige", non: "non", "plus-tard": "" };

  const $ = (s) => document.querySelector(s);
  let etat = normaliser(lireLocal());
  let paquet = "suite";
  let liste = [];
  let index = 0;
  let minuterie = null;
  let serveurDispo = false;

  function lireLocal() {
    try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
  }
  function normaliser(e) {
    const propre = {};
    for (const [id, f] of Object.entries(e || {})) {
      if (!f || typeof f !== "object") continue;
      const d = f.decision in ANCIEN ? ANCIEN[f.decision] : (f.decision in LIBELLES ? f.decision : "");
      propre[id] = { decision: d, note: typeof f.note === "string" ? f.note : "", date: f.date || "" };
    }
    return propre;
  }
  function fusionner(a, b) {
    const r = { ...a };
    for (const [id, f] of Object.entries(b)) {
      if (!r[id] || (f.date || "") > (r[id].date || "")) r[id] = f;
    }
    return r;
  }

  function sauver() {
    localStorage.setItem(CLE, JSON.stringify(etat));
    compter();
    if (!serveurDispo) return;
    clearTimeout(minuterie);
    $("#sauvegarde").textContent = "Enregistrement…";
    minuterie = setTimeout(async () => {
      try {
        const r = await fetch("/api/decisions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(etat) });
        $("#sauvegarde").textContent = r.ok ? "Enregistré dans decisions.json" : "Échec de l'enregistrement";
      } catch { $("#sauvegarde").textContent = "Échec de l'enregistrement"; }
    }, 400);
  }

  const decision = (id) => etat[id]?.decision || "";
  const fiche = (item) => (etat[item.id] ||= { decision: "", note: "", date: "" });

  function compter() {
    for (const d of [...document.querySelectorAll("[data-count]")].map((e) => e.dataset.count)) {
      const tous = ITEMS.filter((i) => i.deck === d);
      document.querySelector(`[data-count="${d}"]`).textContent = `${tous.filter((i) => decision(i.id)).length}/${tous.length}`;
    }
  }

  function filtrer(garderId) {
    const famille = $("#famille").value;
    const restants = $("#restants").checked;
    liste = ITEMS.filter((i) => i.deck === paquet && (!famille || i.family === famille)
      && (!restants || !decision(i.id) || i.id === garderId));
    if (garderId) index = Math.max(0, liste.findIndex((i) => i.id === garderId));
    if (index >= liste.length) index = 0;
  }

  function remplirFamilles() {
    const familles = [...new Set(ITEMS.filter((i) => i.deck === paquet).map((i) => i.family))];
    $("#famille").replaceChildren(new Option("Toutes", ""), ...familles.map((f) => new Option(f, f)));
    $("#famille").parentElement.hidden = familles.length < 2;
  }

  function afficher() {
    const item = liste[index];
    $("#scene").hidden = !item;
    $("#fin").hidden = !!item;
    if (!item) {
      const tous = ITEMS.filter((i) => i.deck === paquet);
      const n = (d) => tous.filter((i) => decision(i.id) === d).length;
      $("#bilan").textContent = `${n("oui")} oui, ${n("mitige")} mitigé, ${n("non")} non.`;
      return;
    }
    const f = fiche(item);
    if (afficher.dernier !== item.id) { $(".fiche").scrollTop = 0; afficher.dernier = item.id; }
    $("#position").textContent = `${index + 1} / ${liste.length}`;
    $("#famille-courante").textContent = item.family;
    $("#nom").textContent = item.name;
    $("#quoi").textContent = item.what || "";

    const demo = $("#demo");
    $("#sans-demo").hidden = !!item.demo;
    demo.hidden = !item.demo;
    if (item.demo && demo.getAttribute("src") !== item.demo) demo.src = item.demo;
    if (!item.demo) demo.removeAttribute("src");
    const lienOk = /^https:\/\//.test(item.link || "");
    for (const a of [$("#lien"), $("#lien-fiche")]) a.href = lienOk ? item.link : "#";
    $("#lien").hidden = !lienOk;
    $("#lien-fiche").hidden = !lienOk || !item.demo;

    const details = [["Quand l'utiliser", item.use], ["À éviter", item.avoid], ["Sur téléphone", item.phone],
      ["Au clavier", item.keyboard], ["Mouvement réduit", item.reduced],
      ["Autres noms", item.aliases], ["Pistes dans la suite (rapprochement automatique, à vérifier)", item.already],
      ["Exemples recensés", item.deck === "references" && item.count ? `${item.count} design systems ou articles` : ""]];
    const lignes = details.filter(([, v]) => v);
    $(".plus").hidden = !lignes.length;
    $("#details").replaceChildren(...lignes.map(([k, v]) => {
      const div = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;
      div.append(dt, dd); return div;
    }));

    const libelles = BOUTONS[item.deck] || BOUTONS.defaut;
    document.querySelectorAll("[data-label]").forEach((el) => (el.textContent = libelles[el.dataset.label]));
    $(".plus").open = item.deck === "references";
    $("#note").value = f.note;
    document.querySelectorAll("[data-decision]").forEach((b) => b.setAttribute("aria-pressed", String(f.decision === b.dataset.decision)));
    const tries = liste.filter((i) => decision(i.id)).length;
    $("#progression").textContent = `${tries} trié${tries > 1 ? "s" : ""} sur ${liste.length}`;
  }

  function decider(d) {
    const item = liste[index]; if (!item) return;
    const f = fiche(item);
    f.decision = f.decision === d ? "" : d;
    f.date = new Date().toISOString();
    sauver();
    if (f.decision && $("#restants").checked) filtrer();
    else if (f.decision) index = Math.min(index + 1, liste.length - 1);
    afficher();
  }

  function aller(delta) {
    if (!liste.length) return;
    index = (index + delta + liste.length) % liste.length;
    afficher();
  }

  function changerPaquet(d) {
    paquet = d; index = 0;
    document.querySelectorAll("[data-deck]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.deck === d)));
    remplirFamilles(); filtrer(); afficher();
  }

  function exporter() {
    const decisions = ITEMS.filter((i) => decision(i.id) || etat[i.id]?.note)
      .map((i) => ({ id: i.id, source: i.deck, nom: i.name, ...etat[i.id] }));
    const blob = new Blob([JSON.stringify({ genere: new Date().toISOString(), decisions }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "decisions.json"; a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importer(fichier) {
    try {
      const data = JSON.parse(await fichier.text());
      const lu = Array.isArray(data.decisions)
        ? Object.fromEntries(data.decisions.map(({ id, source, nom, ...r }) => [id, r]))
        : data;
      etat = fusionner(etat, normaliser(lu));
      sauver(); filtrer(); afficher();
    } catch { alert("Ce fichier n'est pas un export de décisions valide."); }
  }

  document.querySelectorAll("[data-deck]").forEach((b) => (b.onclick = () => changerPaquet(b.dataset.deck)));
  document.querySelectorAll("[data-decision]").forEach((b) => (b.onclick = () => decider(b.dataset.decision)));
  $("#precedent").onclick = () => aller(-1);
  $("#suivant").onclick = () => aller(1);
  $("#restants").onchange = () => { filtrer(liste[index]?.id); afficher(); };
  $("#famille").onchange = () => { index = 0; filtrer(); afficher(); };
  $("#note").oninput = (e) => { const it = liste[index]; if (it) { const f = fiche(it); f.note = e.target.value; f.date = new Date().toISOString(); sauver(); } };
  $("#exporter").onclick = exporter;
  $("#importer").onchange = (e) => e.target.files[0] && importer(e.target.files[0]);

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("textarea, input, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    const map = { 1: "oui", 2: "mitige", 3: "non" };
    if (map[e.key]) { decider(map[e.key]); e.preventDefault(); }
    else if (e.key === "ArrowRight") aller(1);
    else if (e.key === "ArrowLeft") aller(-1);
  });

  compter(); changerPaquet("suite");

  // Reprend les décisions enregistrées sur disque (serveur.py), puis y réécrit l'état fusionné.
  fetch("/api/decisions").then((r) => (r.ok ? r.json() : Promise.reject())).then((disque) => {
    serveurDispo = true;
    etat = fusionner(etat, normaliser(disque));
    sauver(); filtrer(liste[index]?.id); afficher();
  }).catch(() => { $("#sauvegarde").textContent = "Sans serveur : pense à exporter"; });
})();
