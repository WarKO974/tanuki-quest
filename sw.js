/* Tanuki Quest · cache de l'appli (hors ligne). Les données passent toujours par le réseau. */
const V="tq-v4-3-2";
const SHELL=["./","index.html","config.js","engine.js","art.js","rooms.js","buds.js","game.js","manifest.webmanifest","icons/tanuki-q-192.png","icons/tanuki-q-512.png","icons/notif-96.png","fonts/nunito.woff2","fonts/fredoka.woff2","mascots/tanuki.webp","mascots/tanuki-room.webp","mascots/dragon.webp","mascots/dragon-room.webp","mascots/ours.webp","mascots/ours-room.webp","mascots/ado-g.webp","mascots/ado-g-room.webp","mascots/ado-f.webp","mascots/ado-f-room.webp","mascots/tanuki-fg.webp","mascots/dragon-fg.webp","mascots/ours-fg.webp","mascots/ado-g-fg.webp","mascots/ado-f-fg.webp","rooms/tanuki-bare.webp","rooms/dragon-bare.webp","rooms/ours-bare.webp","rooms/ado-g-bare.webp","rooms/ado-f-bare.webp","buds/tanuki-1.webp","buds/tanuki-2.webp","buds/tanuki-3.webp","buds/dragon-1.webp","buds/dragon-2.webp","buds/dragon-3.webp","buds/ours-1.webp","buds/ours-2.webp","buds/ours-3.webp","buds/ado-g-1.webp","buds/ado-g-2.webp","buds/ado-g-3.webp","buds/ado-f-1.webp","buds/ado-f-2.webp","buds/ado-f-3.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
  if(u.origin===location.origin||u.hostname==="cdn.jsdelivr.net"){
    e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:u.origin===location.origin});
      const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
      return hit||net}))}});
/* V4.3 : notifications. Le message arrive déjà déchiffré par le navigateur : {t: titre, b: texte, go: onglet} */
self.addEventListener("push",e=>{let m={};try{m=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(m.t||"Tanuki Quest",{body:m.b||"Du nouveau t'attend.",icon:"icons/tanuki-q-192.png",badge:"icons/notif-96.png",lang:"fr",data:{go:m.go||"room"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const go=String((e.notification.data||{}).go||"room"),home=self.registration.scope;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(async L=>{const c=L.find(x=>x.url.split(/[?#]/)[0].replace(/index\.html$/,"")===home);
    if(c){try{await c.focus();c.postMessage({go});return}catch(x){}}return clients.openWindow(home+"?go="+encodeURIComponent(go))}))});
