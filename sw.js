var C='sanad-v55';
var FILES=['./','index.html','app.html','manifest.webmanifest','logo.svg','1-app.1fa7793b.css','2-app.0a4889b0.js','3-icon-192.png','4-icon-512.png','5-icon-maskable-512.png','6-apple-touch-icon.png','polish.css','polish.js','help.js','extras.css','extras.js','quran.js','payfix.js','peerjs.min.js','AgoraRTC_N.js','room.js','join.html','turn.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  if(/license\.json/.test(e.request.url)){e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(k){k.put('license.json',c)});return r}).catch(function(){return caches.match('license.json').then(function(h){return h||new Response('{}',{headers:{'content-type':'application/json'}})})}));return}
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(function(r){return r}).catch(function(){return caches.match('app.html').then(function(h){return h||caches.match('./')})}));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(r){return r}).catch(function(){
      if(e.request.mode==='navigate')return caches.match('app.html');
    });
  }));
});
