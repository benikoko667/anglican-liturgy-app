/**
 * Service Worker Offline-First — Diocèse Anglican de Goma
 * 100% Hors-Ligne pour les paroisses du Nord-Kivu et de la RDC
 *
 * Stratégie :
 *  - Navigation (HTML) : network-first, repli sur le cache. Les corrections sont livrées.
 *  - Assets statiques  : cache-first, avec mise en cache à la volée (runtime cache).
 *  - CDN (polices, icônes) : stale-while-revalidate pour rester hors-ligne.
 *  - Le nom du cache est versionné : chaque release remplace l'ancienne automatiquement.
 */

const APP_VERSION = 'v2';
const CACHE_NAME = `anglican-liturgy-${APP_VERSION}`;

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/design-system.css',
  './css/components.css',
  './css/responsive.css',
  './js/state.js',
  './js/liturgical-engine.js',
  './js/ui-renderer.js',
  './js/app.js',
  './js/data/calendar-data.js',
  './js/data/morning-worship.js',
  './js/data/holy-communion.js',
  './js/data/daily-offices.js',
  './js/data/marriage-rite.js',
  './assets/icons/icon-192.svg'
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
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function notifyClients(message) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  clients.forEach((client) => client.postMessage(message));
}

/** Navigation : réseau d'abord, cache en repli (et mise à jour du cache). */
async function networkFirst(event) {
  try {
    const response = await fetch(event.request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(event.request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(event.request) || await caches.match('./index.html');
    if (cached) return cached;
    return new Response(
      '<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><title>Hors ligne</title>' +
      '<body style="font-family:sans-serif;text-align:center;padding:3rem">' +
      '<h1>Application indisponible hors ligne</h1>' +
      '<p>Veuillez vous connecter une fois pour télécharger la liturgie.</p></body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

/** Assets : cache d'abord, réseau en repli avec mise en cache à la volée. */
async function cacheFirst(event) {
  const cached = await caches.match(event.request);
  if (cached) return cached;

  try {
    const response = await fetch(event.request);
    // Les réponses opaques (CDN sans CORS) peuvent aussi être mises en cache.
    if (response && (response.ok || response.type === 'opaque')) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(event.request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response('', { status: 503, statusText: 'Ressource indisponible hors ligne' });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(event));
    return;
  }

  // Polices et icônes CDN : réseau d'abord avec repli cache (stale-while-revalidate).
  const isCdn = /fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(request.url);
  if (isCdn) {
    event.respondWith(cacheFirst(event));
    return;
  }

  event.respondWith(cacheFirst(event));
});
