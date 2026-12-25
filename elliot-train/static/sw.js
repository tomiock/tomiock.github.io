// Minimal service worker: makes the app installable as a PWA.
// All requests go to the network; the dashboard is useless offline anyway.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('fetch', () => {});
