/* Interface de conversation — sans dépendance.
   [data-chat] : le champ grandit avec le texte, Entrée envoie, Maj + Entrée va à la ligne (pas pendant une saisie IME).
   Le fil reste collé en bas tant qu'on n'est pas remonté ; sinon un bouton ramène aux derniers messages.
   L'historique se masque (ordinateur) ou s'ouvre par-dessus (téléphone) ; Échap le referme.
   API : element.addMessage('user' | 'ai', texte) renvoie le nœud ; élément.setPending(nœud, bool).
   L'envoi émet « chat:send » (detail.text) : branchez-y votre appel au modèle. Le texte est inséré en textContent. */
(() => {
  document.querySelectorAll('[data-chat]').forEach((chat) => {
    const thread = chat.querySelector('.chat-thread');
    const col = chat.querySelector('.chat-col');
    const form = chat.querySelector('.chat-composer');
    const input = chat.querySelector('.chat-input');
    const send = chat.querySelector('.chat-send');
    const jump = chat.querySelector('.chat-jump');
    const toggles = chat.querySelectorAll('[data-chat-toggle-side]');
    const MOBILE = matchMedia('(max-width: 800px)');

    // Hauteur du champ, pour placer le bouton « derniers messages » juste au-dessus
    new ResizeObserver(() => chat.style.setProperty('--composer-h', form.offsetHeight + 'px')).observe(form);

    const nearBottom = () => thread.scrollHeight - thread.scrollTop - thread.clientHeight < 80;
    const toBottom = () => { thread.scrollTop = thread.scrollHeight; };
    thread.addEventListener('scroll', () => { jump.hidden = nearBottom(); }, { passive: true });
    jump.addEventListener('click', () => { toBottom(); input.focus(); });

    const grow = () => {
      input.style.height = 'auto';
      input.style.height = input.scrollHeight + 'px';
      send.disabled = !input.value.trim();
    };
    input.addEventListener('input', grow);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
    });

    chat.addMessage = (role, text) => {
      const stick = nearBottom();
      const el = document.createElement('div');
      el.className = 'msg ' + (role === 'user' ? 'msg-user' : 'msg-ai');
      const who = document.createElement('span');
      who.className = 'visually-hidden';
      who.textContent = role === 'user' ? 'Vous : ' : 'Assistant : ';
      el.append(who, document.createTextNode(text));
      col.append(el);
      if (stick || role === 'user') toBottom();
      return el;
    };
    chat.setPending = (el, on) => { el.classList.toggle('is-pending', on); el.setAttribute('aria-busy', String(on)); };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      chat.addMessage('user', text);
      input.value = '';
      grow();
      chat.dispatchEvent(new CustomEvent('chat:send', { detail: { text } }));
    });

    // Historique
    const isOpen = () => (MOBILE.matches ? chat.classList.contains('is-side-open') : !chat.classList.contains('is-side-hidden'));
    const side = chat.querySelector('.chat-side');
    const main = chat.querySelector('.chat-main');
    const opener = main.querySelector('[data-chat-toggle-side]');
    const setSide = (open, moveFocus = true) => {
      const hadFocus = side.contains(document.activeElement);
      if (MOBILE.matches) chat.classList.toggle('is-side-open', open);
      else chat.classList.toggle('is-side-hidden', !open);
      side.inert = !open;
      main.inert = MOBILE.matches && open;
      toggles.forEach((b) => b.setAttribute('aria-expanded', String(open)));
      opener.setAttribute('aria-label', open ? "Masquer l'historique" : "Afficher l'historique");
      if (MOBILE.matches && open && moveFocus) side.querySelector('.chat-history a[aria-current]').focus();
      if (!open && hadFocus) opener.focus({preventScroll:true});
    };
    toggles.forEach((b) => b.addEventListener('click', () => setSide(!isOpen())));
    chat.addEventListener('keydown', (e) => { if (e.key === 'Escape' && MOBILE.matches && isOpen()) { setSide(false); const t = chat.querySelector('.chat-top [data-chat-toggle-side]'); t && t.focus(); } });
    document.addEventListener('pointerdown', (e) => { if (MOBILE.matches && isOpen() && !chat.querySelector('.chat-side').contains(e.target) && !e.target.closest('[data-chat-toggle-side]')) setSide(false); });
    chat.querySelectorAll('.chat-history a').forEach((a) => a.addEventListener('click', () => { if (MOBILE.matches) setSide(false); }));
    MOBILE.addEventListener('change', () => {
      chat.classList.remove('is-side-open');
      setSide(isOpen(), false);
    });
    setSide(isOpen(), false);

    grow();
    toBottom();
  });
})();
