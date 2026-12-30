// Network first, so an update shows on the next visit. The saved copy is used when offline.
const CACHE='alp-v1',FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/rubik-hebrew-wght-normal.woff2','fonts/rubik-latin-wght-normal.woff2'];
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
