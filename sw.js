var C='sanad-v64-knz-3d-cards';
var FILES=['./','index.html','app.html','manifest.webmanifest','logo.svg','1-app.1fa7793b.css','2-app.0a4889b0.js','3-icon-192.png','4-icon-512.png','5-icon-maskable-512.png','6-apple-touch-icon.png','polish.css','polish.js','help.js','extras.css','extras.js','quran.js','payfix.js','join.html','turn.json',
'3d.min.js','knz3d.js','knzq.js','knzg.js','knz-quran.woff2','knz-games.html','knz.html','knz-tajweed.html','knz-rihla.html','knz-memory.html','knz-order.html','knz-expert.html','knz-mut.html','knz-nasikh.html','knz-race.html','knz-tower.html','knz-wheel.html','knz-world.html','knz-letters.html','img/g-chest.png','img/g-lens.png','img/g-compass.png','img/g-cards.png','img/g-order.png','img/g-scales.png','img/g-mut.png','img/g-pen.png','img/g-flag.png','img/g-tower.png','img/g-wheel.png','img/g-letters.png','img/g-world.png'];
var QURAN=[];
(function(){for(var i=1;i<=114;i++)QURAN.push('quran/'+('00'+i).slice(-3)+'.json')})();
function addOne(c,u){return c.add(new Request(u,{cache:'reload'})).catch(function(){return c.add(new Request(u)).catch(function(){})})}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    var chain=Promise.resolve();
    FILES.forEach(function(u){chain=chain.then(function(){return addOne(c,u)})});
    return chain;
  }).then(function(){
    return caches.open(C).then(function(c){
      var idx=0;
      function worker(){
        if(idx>=QURAN.length)return Promise.resolve();
        var u=QURAN[idx++];
        return c.add(new Request(u,{cache:'reload'})).catch(function(){}).then(worker);
      }
      var ws=[];
      for(var k=0;k<6;k++)ws.push(worker());
      return Promise.all(ws);
    });
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function put(req,res){try{if(res&&res.ok&&res.status===200){var c=res.clone();caches.open(C).then(function(k){k.put(req,c)}).catch(function(){})}}catch(_){}return res}
function cacheFirst(req){return caches.match(req,{ignoreSearch:true}).then(function(hit){
  if(hit)return hit;
  return fetch(req).then(function(r){return put(req,r)});
})}
function netFirst(req,isNav){return fetch(req,{cache:'reload'}).then(function(r){return put(req,r)}).catch(function(){
  return caches.match(req,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    if(isNav)return caches.match('app.html').then(function(h){return h||caches.match('./')});
    return new Response('',{status:504,statusText:'offline'});
  });
})}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url;
  try{url=new URL(req.url)}catch(_){return}
  if(url.origin!==self.location.origin)return;
  var p=url.pathname;
  if(/license\.json$/.test(p)){e.respondWith(fetch(req).then(function(r){var c=r.clone();caches.open(C).then(function(k){k.put('license.json',c)});return r}).catch(function(){return caches.match('license.json').then(function(h){return h||new Response('{}',{headers:{'content-type':'application/json'}})})}));return}
  if(/\/quran\/[^\/]+\.json$/.test(p)){e.respondWith(cacheFirst(req));return}
  if(/\/knz[^\/]*\.html$/.test(p)){e.respondWith(netFirst(req,false));return}
  if(req.mode==='navigate'){e.respondWith(netFirst(req,true));return}
  e.respondWith(cacheFirst(req));
});
