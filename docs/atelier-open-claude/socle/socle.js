/* Socle — le strict nécessaire en JavaScript. Sans dépendance, sans framework.
   Tout le reste (popover, dialog, champs) est natif dans le navigateur.
   - Modale : data-open-modal="id" ouvre <dialog class="ui-modal" id="id"> ; data-close-modal ferme.
   - Menu : <button popovertarget="id"> + <div class="ui-menu" popover id="id" role="menu"> ; flèches, Début, Fin.
   - Ancrage : popovers et menus s'ouvrent sous leur bouton quand le navigateur sait le faire.
   - Infobulle : Échap la masque (WCAG 1.4.13).
   - Formulaire : <form data-validate> affiche les erreurs en clair et place le focus sur la première. */
(() => {
  "use strict";

  // Modale
  document.addEventListener("click", (e) => {
    const ouvrir = e.target.closest("[data-open-modal]");
    if (ouvrir) document.getElementById(ouvrir.dataset.openModal)?.showModal();
    const fermer = e.target.closest("[data-close-modal]");
    if (fermer) fermer.closest("dialog")?.close(fermer.value || "");
  });
  // Clic sur le fond de la modale : fermeture.
  document.addEventListener("click", (e) => {
    if (e.target instanceof HTMLDialogElement && e.target.matches(".ui-modal[data-close-on-backdrop]")) {
      const r = e.target.getBoundingClientRect();
      const dedans = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!dedans) e.target.close();
    }
  });

  // Ancrage des popovers à leur déclencheur
  let n = 0;
  for (const bouton of document.querySelectorAll("[popovertarget]")) {
    const cible = document.getElementById(bouton.getAttribute("popovertarget"));
    if (!cible || !CSS.supports("anchor-name: --a")) continue;
    const nom = `--ui-ancre-${++n}`;
    bouton.style.anchorName = nom;
    cible.style.positionAnchor = nom;
  }

  // Menu : focus et flèches
  const items = (menu) => [...menu.querySelectorAll(".ui-menu-item:not(:disabled)")];
  for (const menu of document.querySelectorAll(".ui-menu[popover]")) {
    menu.addEventListener("toggle", (e) => { if (e.newState === "open") items(menu)[0]?.focus(); });
    menu.addEventListener("keydown", (e) => {
      const liste = items(menu);
      const i = liste.indexOf(document.activeElement);
      const aller = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: liste.length - 1 }[e.key];
      if (aller === undefined) return;
      e.preventDefault();
      liste[(aller + liste.length) % liste.length]?.focus();
    });
    menu.addEventListener("click", (e) => { if (e.target.closest(".ui-menu-item")) menu.hidePopover(); });
  }

  // Infobulle : Échap la masque jusqu'à la prochaine sortie du pointeur ou du focus
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    for (const w of document.querySelectorAll(".ui-tooltip-wrap:is(:hover, :focus-within)")) w.dataset.dismissed = "";
  });
  for (const w of document.querySelectorAll(".ui-tooltip-wrap")) {
    const reset = () => delete w.dataset.dismissed;
    w.addEventListener("mouseleave", reset);
    w.addEventListener("focusout", reset);
  }

  // Formulaire : erreurs lisibles, reliées au champ, focus sur la première
  for (const form of document.querySelectorAll("form[data-validate]")) {
    form.noValidate = true;
    const champs = () => [...form.querySelectorAll("input, textarea, select")].filter((c) => c.willValidate);
    const zoneErreur = (c) => document.getElementById(c.getAttribute("aria-describedby")?.split(" ").find((id) => document.getElementById(id)?.classList.contains("ui-error")) || "");
    const verifier = (c) => {
      const zone = zoneErreur(c);
      const ok = c.checkValidity();
      c.toggleAttribute("aria-invalid", !ok);
      if (!ok) c.setAttribute("aria-invalid", "true");
      if (zone) zone.textContent = ok ? "" : (c.dataset.error || c.validationMessage);
      return ok;
    };
    form.addEventListener("submit", (e) => {
      const invalides = champs().filter((c) => !verifier(c));
      if (invalides.length) { e.preventDefault(); invalides[0].focus(); }
    });
    form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid")) verifier(e.target); });
  }
})();
