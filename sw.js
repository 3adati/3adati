/* عامل الخدمة: يحفظ التطبيق ليعمل بدون إنترنت. بياناتك لا تمر من هنا */
const VERSION='f627fa64bbd0',CACHE='habits-'+VERSION;
const ASSETS=['./','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data=='skipWaiting')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('habits-')&&x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;
 if(r.method!='GET'||u.origin!=self.location.origin)return;
 const home=r.mode=='navigate'&&(u.pathname==base||u.pathname==base+'index.html');
 e.respondWith(caches.open(CACHE).then(c=>c.match(home?'./':r,{ignoreSearch:home})).then(hit=>hit||fetch(r)))});
