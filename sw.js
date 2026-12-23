// Önce internetteki son sürüm; 3,5 sn içinde gelmezse telefondaki kopya açılır.
const C='blokvarn-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('blokvarn-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 if(r.mode=='navigate'){if(!/\/(index\.html)?$/.test(u.pathname))return;const net=fetch('./',{cache:'no-cache'}).then(async q=>{if(q.ok){const k=q.clone();await(await caches.open(C)).put('./',k)}return q});e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const old=await(await caches.open(C)).match('./');if(!old)return net;return Promise.race([net.then(q=>q.ok?q:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),3500))])})());return}
 if(/\.(png|webmanifest)$/.test(u.pathname))e.respondWith(caches.open(C).then(c=>c.match(r)).then(q=>q||fetch(r)))});
