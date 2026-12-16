var C='sanad-v57';
var FILES=['./','index.html','app.html','manifest.webmanifest','logo.svg','1-app.1fa7793b.css','2-app.0a4889b0.js','3-icon-192.png','4-icon-512.png','5-icon-maskable-512.png','6-apple-touch-icon.png','polish.css','polish.js','help.js','extras.css','extras.js','quran.js','payfix.js','peerjs.min.js','AgoraRTC_N.js','room.js','join.html','turn.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(FILES.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}));
}).then(function(){return self.skipWaiting()}))});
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
function warmOne(u){return caches.match(u,{ignoreSearch:true}).then(function(hit){
  if(hit)return;
  return fetch(u,{cache:'force-cache'}).then(function(r){
    if(r&&r.ok)return caches.open(C).then(function(k){return k.put(u,r.clone())});
  }).catch(function(){});
})}
var warmed=false;
function warmQuran(){
  if(warmed)return;warmed=true;
  var list=[],i;
  for(i=1;i<=114;i++)list.push('quran/'+('00'+i).slice(-3)+'.json');
  var idx=0;
  function step(){
    if(idx>=list.length)return;
    var chunk=list.slice(idx,idx+4);idx+=4;
    Promise.all(chunk.map(warmOne)).then(function(){setTimeout(step,800)}).catch(function(){setTimeout(step,800)});
  }
  setTimeout(step,1500);
}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url;
  try{url=new URL(req.url)}catch(_){return}
  if(url.origin!==self.location.origin)return;
  var p=url.pathname;
  if(/license\.json$/.test(p)){e.respondWith(fetch(req).then(function(r){var c=r.clone();caches.open(C).then(function(k){k.put('license.json',c)});return r}).catch(function(){return caches.match('license.json').then(function(h){return h||new Response('{}',{headers:{'content-type':'application/json'}})})}));return}
  if(/\/quran\/[^\/]+\.json$/.test(p)){e.respondWith(cacheFirst(req));return}
  if(/\/knz[^\/]*\.html$/.test(p)){e.respondWith(netFirst(req,false));warmQuran();return}
  if(req.mode==='navigate'){e.respondWith(netFirst(req,true));return}
  e.respondWith(cacheFirst(req));
});
