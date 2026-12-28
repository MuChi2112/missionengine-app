const CACHE = 'missionengine-4d91646cd6f0';
const FILES = ["assets/backend-BTORXudN.js","assets/drafts-CJUj5Oc6.css","assets/drafts-Cy9nBfnT.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-Bge4glsx.css","assets/index-BvMQhRBS.js","assets/index-Cj2mGXA7.js","assets/index-DHM__QR-.js","assets/index-DWkPzUYB.css","assets/index-cqh7_UcH.js","assets/jsx-runtime-BS1nbQ_r.js","assets/sql-wasm-browser-Bu87Kycj.wasm","assets/waypoints-BNLSP7JN.js","daily.webmanifest","daily/favicon.svg","daily/icons/apple-touch-icon.png","daily/icons/icon-192.png","daily/icons/icon-512.png","daily/icons/icon-maskable-512.png","daily/","flowtree.webmanifest","flowtree/drafts/","flowtree/favicon.svg","flowtree/icons/apple-touch-icon.png","flowtree/icons/icon-192.png","flowtree/icons/icon-512.png","flowtree/icons/icon-maskable-512.png","flowtree/","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","./","shim.js","sync/"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('missionengine-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate';
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(page ? fetch(e.request).catch(async () => (await cached()) ?? Response.error()) : cached().then((r) => r ?? fetch(e.request)));
});
