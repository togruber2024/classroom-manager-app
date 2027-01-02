const CACHE='classroom-manager-v2120';
const ASSETS=["./","./index.html","./Start.html","./demo.html","./demo.js","./demo-schutz.js","./theme.js","./lo-update.js","./app.js","./design.css","./stil/gemeinsam.css","./stil/farbe-studio.css","./stil/farbe-rainbow.css","./stil/haupt.css","./stil/notenkarten.css","./stil/noten-grund.css","./stil/noten.css","./stil/noten-tests.css","./stil/sitzplan-grund.css","./stil/sitzplan.css","./stil/bausteine.css","./manifest.webmanifest","./icon.svg","./icon-klein.svg","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./noten/index.html","./noten/noten.js","./noten/beispieldaten.js","./sitzplan/index.html","./sitzplan/sitzplan.js","./vendor/pdfjs.js","./vendor/pdfjs-worker.js","./vendor/jsqr.js","./vendor/html2canvas.js","./unterricht/unterricht.css","./unterricht/noten.css","./unterricht/demo.js"];
const NR=CACHE.split('-v')[1];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(a=>new Request(a+'?v='+NR,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{
 for(const key of await caches.keys())if((key.startsWith('classroom-manager-v')||key.startsWith('classroom-preview-'))&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})())});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;event.respondWith((async()=>{
 const cache=await caches.open(CACHE),fest=url.searchParams.get('v')===NR;
 /* Dateien dieser Version (?v=…) ändern sich nie: direkt aus dem Zwischenspeicher. So bleibt keine Seite ohne Gestaltung oder Skript stehen, wenn das Netz stockt. */
 if(fest){const da=await cache.match(event.request);if(da)return da}
 /* Alles andere: beim Server nachfragen (kurz per ETag, meist „unverändert“), damit eine neue Version nicht hängen bleibt. Antwortet er mit einem Fehler oder gar nicht, gilt der Zwischenspeicher. */
 let antwort;try{antwort=await fetch(new Request(event.request,{cache:'no-cache'}))}catch{}
 if(antwort?.ok){if(!url.searchParams.has('update-check'))event.waitUntil(cache.put(event.request,antwort.clone()).catch(()=>{}));return antwort}
 return await cache.match(event.request,{ignoreSearch:true})||antwort||Response.error()
})())});

self.addEventListener('message',event=>{if(event.data?.type==='GET_CACHE_NAME'&&event.ports[0])event.ports[0].postMessage({cacheName:CACHE})});
