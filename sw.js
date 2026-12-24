const V='gq-v14';
const FILES=['./','index.html','pix.js','reminder.ics','manifest.json','icon-180.png','icon-192.png','icon-512.png','fonts/lalezar-ar.woff2','fonts/lalezar-lat.woff2','fonts/ps2p.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
/* a new version replaces the page that is already open, so the first launch shows it; a first install reloads nothing */
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith('gq-')&&k!==V);
  await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith((own?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok&&own){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
