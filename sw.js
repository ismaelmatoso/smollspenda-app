// Cache simples para a versão alojada: a app abre mesmo sem rede. Os dados nunca passam por aqui.
const V='smollspenda-v0.84.0',F=['./','./index.html','./config.js','./manifest.webmanifest','./privacy.html','./terms.html','./lang/pt.js','./lang/en.js','./lang/es.js','./lang/fr.js','./lang/de.js','./lang/it.js','./lang/uk.js','./lang/ru.js','./lang/nl.js','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./vendor/qrcode.js','./vendor/jsQR.js','./vendor/jsQR.LICENSE.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(ch=>ch.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))))});
