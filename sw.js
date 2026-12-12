self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('push',e=>{
  let m={};try{m=e.data?e.data.json():{}}catch(_){m={title:'السنديان',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(m.title||'السنديان',{body:m.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:m.id,dir:'rtl',lang:'ar',data:{url:m.url||'./',id:m.id}}));
});

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const d=e.notification.data||{};
  const url=new URL(d.url||'./',self.registration.scope).href;
  e.waitUntil((async()=>{
    if(d.ev&&d.id){try{await fetch(d.ev,{method:'POST',body:JSON.stringify({k:'open',id:d.id,dev:d.dev,kind:d.kind})})}catch(_){}}
    const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const c=list.find(w=>w.url.startsWith(self.registration.scope));
    if(c){await c.focus();c.postMessage({t:'open',id:d.id,url});return}
    await self.clients.openWindow(url);
  })());
});
