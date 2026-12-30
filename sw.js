// application hors connexion : la coquille est gardee ici, le jeu choisi par le joueur est dans le cache « jeu » de son appareil
const V='coquille-5', L=['./','index.html','touches.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('coquille-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  if(u.pathname.endsWith('/jeu.html')){e.respondWith(caches.open('jeu').then(c=>c.match(u.origin+u.pathname)).then(async r=>r?new Response(new Blob([await r.blob(),'<script src="touches.js"></script>'],{type:'text/html'}),{headers:{'Content-Type':'text/html; charset=utf-8'}}):Response.redirect('./',302)));return}
  if(/\/moteur\.(json|html)$/.test(u.pathname))return;
  // version en ligne d'abord (2 s au plus), sinon celle gardee sur l'appareil
  e.respondWith((async()=>{const c=await caches.open(V), g=await c.match(e.request,{ignoreSearch:true}); const n=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(c.put(e.request,r.clone()));return r}); if(!g)return n; n.catch(()=>{}); return Promise.race([n.then(r=>r.ok?r:g).catch(()=>g),new Promise(r=>setTimeout(()=>r(g),2000))])})())});
