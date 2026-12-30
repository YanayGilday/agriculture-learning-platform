// Network first, so an update shows on the next visit. The saved copy is used when offline.
const CACHE='alp-v3',FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/rubik-hebrew-wght-normal.woff2','fonts/rubik-latin-wght-normal.woff2','img/liver.webp','img/cross.webp','img/organs.webp','img/moss.webp','img/capsule.webp','img/sorus.webp','img/proth.webp','img/under.webp','img/strobS.webp','img/endo.webp','img/grain.webp','img/ovule.webp','img/fern.webp','img/equi.webp','img/lyco.webp','img/strobL.webp','img/sela.webp','img/pine.webp','img/seed.webp','img/liver__2.webp','img/cross__2.webp','img/organs__2.webp','img/capsule__2.webp','img/fern__2.webp','img/proth__2.webp','img/equi__2.webp','img/lyco__2.webp','img/sela__2.webp','img/strobS__2.webp','img/pine__2.webp','img/k-liver.webp','img/k-liver-s.webp','img/k-moss.webp','img/k-moss-g.webp','img/k-moss-s.webp','img/k-fern.webp','img/k-fern-g.webp','img/k-equi.webp','img/k-equi-g.webp','img/k-lyco.webp','img/k-lyco-g.webp','img/k-sela.webp','img/k-sela-g.webp','img/k-pine.webp','img/k-pine-g.webp','img/k-ovule.webp','img/k-t-cycle.webp','img/k-t-algae.webp','img/k-t-fungi.webp','img/k-t-angio.webp','img/k-ovule-g.webp','img/k-ovule-s.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('alp-')&&x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE),stop=new AbortController(),t=setTimeout(()=>stop.abort(),4000);
    try{const r=await fetch(e.request.url,{signal:stop.signal,cache:'no-cache'});clearTimeout(t);if(r.ok)e.waitUntil(cache.put(e.request,r.clone()));return r}
    catch{clearTimeout(t);return await cache.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'&&await cache.match('./'))||Response.error()}
  })());
});
