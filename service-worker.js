/* ============================================================
   service-worker.js — Trainer OS v3.0
   
   Strategy: Cache-first for app shell, network-first for
   manifest. Silent background updates with user notification.
   ============================================================ */

const CACHE_VERSION  = "traineros-v3.2";
const CACHE_FALLBACK = "/Trainer-OS/";

/* All files that make up the app shell. */
const APP_SHELL = [
  "/Trainer-OS/",
  "/Trainer-OS/index.html",
  "/Trainer-OS/manifest.webmanifest",
  "/Trainer-OS/css/app.css",
  "/Trainer-OS/css/print.css",
  "/Trainer-OS/js/utils.js",
  "/Trainer-OS/js/exerciseData.js",
  "/Trainer-OS/js/state.js",
  "/Trainer-OS/js/storage.js",
  "/Trainer-OS/js/modals.js",
  "/Trainer-OS/js/render.js",
  "/Trainer-OS/js/history.js",
  "/Trainer-OS/js/assessments.js",
  "/Trainer-OS/js/exerciseLibrary.js",
  "/Trainer-OS/js/print.js",
  "/Trainer-OS/js/app.js",
  "/Trainer-OS/js/pwa.js",
  "/Trainer-OS/icons/icon-192.png",
  "/Trainer-OS/icons/icon-512.png",
  "/Trainer-OS/icons/apple-touch-icon.png",
  "/Trainer-OS/icons/favicon-32.png",
  "/Trainer-OS/icons/favicon-16.png",
];

/* ---------- Install: cache the app shell ---------- */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())  // activate immediately
  );
});

/* ---------- Activate: clean up old caches ---------- */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_VERSION)
          .map(key => {
            console.log("[SW] Deleting old cache:", key);
            return caches.delete(key);
          })
      ))
      .then(() => self.clients.claim())  // take control of all tabs immediately
  );
});

/* ---------- Fetch: cache-first for app shell ---------- */
self.addEventListener("fetch", event => {
  // Only handle GET requests for same-origin resources
  if (event.request.method !== "GET") return;
  
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) {
          // Serve from cache, but revalidate in background
          const networkFetch = fetch(event.request)
            .then(response => {
              if (response && response.status === 200) {
                const clone = response.clone();
                caches.open(CACHE_VERSION)
                  .then(cache => cache.put(event.request, clone));
              }
              return response;
            })
            .catch(() => {/* offline — cached version already served */});
          
          return cached;
        }

        // Not in cache — fetch from network and cache it
        return fetch(event.request)
          .then(response => {
            if (!response || response.status !== 200) return response;
            const clone = response.clone();
            caches.open(CACHE_VERSION)
              .then(cache => cache.put(event.request, clone));
            return response;
          })
          .catch(() => {
            // Offline and not cached — return fallback for navigation
            if (event.request.mode === "navigate") {
              return caches.match(CACHE_FALLBACK);
            }
          });
      })
  );
});

/* ---------- Update notification ----------
   When a new service worker is waiting, message all clients
   so the app can show the "new version available" prompt.   */
self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
