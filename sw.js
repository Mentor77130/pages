// application hors connexion : la coquille est gardee ici, le jeu choisi par le joueur est dans le cache « jeu » de son appareil
const V='coquille-1', L=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('coquille-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  if(u.pathname.endsWith('/jeu.html')){e.respondWith(caches.open('jeu').then(c=>c.match(u.origin+u.pathname)).then(r=>r||Response.redirect('./',302)));return}
  e.respondWith(caches.open(V).then(async c=>{const g=await c.match(e.request,{ignoreSearch:true}); const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}); if(g){n.catch(()=>{});return g} return n}))});
