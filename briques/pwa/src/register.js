/* À inclure dans la page. Appelle onUpdate(appliquer) quand une nouvelle version attend :
   afficher un bouton « Recharger » qui appelle appliquer(). */
export function registerSW(onUpdate) {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('/sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w && w.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) onUpdate(() => w.postMessage('SKIP_WAITING'));
      });
    });
  });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
}
