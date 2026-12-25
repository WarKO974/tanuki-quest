/* Aperçu V4.3 : notifications seules, aucun cache */
self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
/* V4.3 : notifications. Le message arrive déjà déchiffré par le navigateur : {t: titre, b: texte, go: onglet} */
self.addEventListener("push",e=>{let m={};try{m=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(m.t||"Tanuki Quest",{body:m.b||"Du nouveau t'attend.",icon:"icons/tanuki-q-192.png",badge:"icons/notif-96.png",lang:"fr",data:{go:m.go||"room"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const go=String((e.notification.data||{}).go||"room"),home=self.registration.scope;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(async L=>{const c=L.find(x=>x.url.split(/[?#]/)[0].replace(/index\.html$/,"")===home);
    if(c){try{await c.focus();c.postMessage({go});return}catch(x){}}return clients.openWindow(home+"?go="+encodeURIComponent(go))}))});
