/*! coi-serviceworker - Cross-Origin Isolation for GitHub Pages */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
      fetch(req).then((response) => {
        if (response.status === 0) return response;
        const headers = new Headers(response.headers);
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      }).catch((e) => {
        console.error(e);
        throw e;
      })
    );
  });
} else {
  (() => {
    if (window.crossOriginIsolated) return;
    if (!window.isSecureContext || !('serviceWorker' in navigator)) return;

    const src = document.currentScript && document.currentScript.src;
    if (!src) return;

    const reloadOnce = () => {
      if (!sessionStorage.getItem('coiReloaded')) {
        sessionStorage.setItem('coiReloaded', '1');
        window.location.reload();
      }
    };

    navigator.serviceWorker.register(src).then((reg) => {
      if (reg.active && !navigator.serviceWorker.controller) {
        reloadOnce();
        return;
      }
      const sw = reg.installing || reg.waiting;
      if (sw) {
        sw.addEventListener('statechange', () => {
          if (sw.state === 'activated') reloadOnce();
        });
      }
    }).catch((err) => console.warn('ServiceWorker COI non enregistré :', err));
  })();
}
