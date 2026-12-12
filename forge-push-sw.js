'use strict';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',event=>{
 let payload={};try{payload=event.data?.json()||{};}catch{}
 const tag=typeof payload.tag==='string'?payload.tag.slice(0,128):'forge-notification';
 event.waitUntil(self.registration.showNotification('Forge Coaching',{body:'Apri Forge Coaching per visualizzare i dettagli.',tag,data:{url:new URL('./',self.location.href).href}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const url=new URL('./',self.location.href).href;
 event.waitUntil((async()=>{const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});const client=list.find(c=>c.url.startsWith(url));if(client){await client.focus();return;}await self.clients.openWindow(url);})());
});
