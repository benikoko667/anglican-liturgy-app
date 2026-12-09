/**
 * Service Worker Offline-First — Diocèse Anglican de Goma
 * 100% Hors-Ligne pour les paroisses du Nord-Kivu et de la RDC
 *
 * Stratégie (v13) :
 *  - Ressources de l'app (HTML, CSS, JS, icônes locales) : network-first,
 *    avec `cache: 'reload'` pour contourner AUSSI le cache HTTP du navigateur
 *    (un network-first seul peut encore renvoyer un CSS/JS périmé).
 *  - CDN (polices, Font Awesome) : stale-while-revalidate.
 *  - Repli intégral sur le cache en cas de perte réseau, offline conservé.
 *  - Le nom du cache est versionné : chaque release supprime l'ancien cache.
 *  - Message FORCE_UPDATE : vidage des caches, pour le bouton de dépannage.
 *  - reset-cache.html : page autonome de réinitialisation, utilisable même
 *    quand un ancien app.js empêche le bouton intégré de s'afficher.
 */

const APP_VERSION = 'v15';
const CACHE_NAME = `anglican-liturgy-${APP_VERSION}`;

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/design-system.css',
  './css/components.css',
  './css/responsive.css',
  './css/splash.css',
  './js/state.js',
  './js/liturgical-engine.js',
  './js/ui-renderer.js',
  './js/splash.js',
  './js/app.js',
  './js/data/calendar-data.js',
  './js/data/canonical-prayers.js',
  './js/data/morning-worship.js',
  './js/data/holy-communion.js',
  './js/data/daily-offices.js',
  './js/data/marriage-rite.js',
  './assets/icons/favicon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch((error) => console.warn('[ServiceWorker] Cache incomplet à l’installation:', error))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('anglican-liturgy-') && key !== CACHE_NAME)
          .map((key) => {
            console.log('[ServiceWorker] Ancien cache supprimé:', key);
            return caches.delete(key);
          })
      ))
      .then(() => self.clients.claim())
      .then(() => notifyClients({ type: 'CACHE_UPDATED', version: APP_VERSION }))
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data.type === 'FORCE_UPDATE') {
    event.waitUntil(
      caches.keys()
        .then((keys) => Promise.all(
          keys
            .filter((key) => key.startsWith('anglican-liturgy-'))
            .map((key) => caches.delete(key))
        ))
        .then(() => self.skipWaiting())
        .then(() => notifyClients({ type: 'CACHE_UPDATED', version: APP_VERSION }))
    );
  }
});

async function notifyClients(message) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  clients.forEach((client) => client.postMessage(message));
}

function offlineResponse(request) {
  if (request.mode === 'navigate') {
    return new Response(
      '<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><title>Hors ligne</title>' +
      '<body style="font-family:sans-serif;text-align:center;padding:3rem">' +
      '<h1>Application indisponible hors ligne</h1>' +
      '<p>Veuillez vous connecter une fois pour télécharger la liturgie.</p></body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
  return new Response('', { status: 503, statusText: 'Ressource indisponible hors ligne' });
}

/** Ressources de l'app : réseau d'abord (modifications visibles), cache en repli. */
async function networkFirst(event) {
  try {
    // `reload` force le réseau : sans cela, le cache HTTP du navigateur peut
    // renvoyer un ancien CSS/JS alors que le HTML, lui, est à jour.
    const response = await fetch(event.request, { cache: 'reload' });
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(event.request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    if (event.request.mode === 'navigate') {
      const shell = await caches.match('./index.html');
      if (shell) return shell;
    }
    return offlineResponse(event.request);
  }
}

/** CDN : on sert le cache immédiatement puis on le rafraîchit en arrière-plan. */
async function staleWhileRevalidate(event) {
  const cached = await caches.match(event.request);
  const updated = fetch(event.request, { cache: 'reload' })
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        const copy = response.clone();
        // Écriture en arrière-plan : la réponse n'attend pas le cache.
        caches.open(CACHE_NAME)
          .then(cache => cache.put(event.request, copy))
          .catch(() => {});
      }
      return response;
    })
    .catch(() => null);

  if (cached) return cached;
  return (await updated) || offlineResponse(event.request);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let isSameOrigin = false;
  try {
    isSameOrigin = new URL(request.url).origin === self.location.origin;
  } catch (error) {
    isSameOrigin = request.url.startsWith('./');
  }

  // Tout ce qui appartient à l'app passe en réseau prioritaire : plus jamais
  // d'ancien CSS/JS servi depuis le cache alors que le HTML a été mis à jour.
  if (isSameOrigin || request.mode === 'navigate') {
    event.respondWith(networkFirst(event));
    return;
  }

  event.respondWith(staleWhileRevalidate(event));
});
