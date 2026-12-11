/* Sanad lesson room (teacher side).
   Adds a «غرفة الحصة» tool: the teacher opens a room, picks how long the lesson runs,
   sends the link, and students join from it in the browser. Audio + video + screen share.
   Runs inside the app, so the whiteboard and games stay usable during the call.
   Signaling: PeerJS public broker. Media: direct peer-to-peer (STUN), relay optional.
   Adds UI only; it does not touch payment, the tools, or the lesson data. */
(function(){
'use strict';
var AR=(function(){try{return JSON.parse(localStorage.getItem('tt.lang.v1'))!=='en'}catch(e){return true}})();
var X=AR?{
  tile:'غرفة الحصة',
  ttl:'غرفة الحصة', sub:'افتحي غرفة، ابعتِ الرابط للطالب، واتكلموا من غير أي حد زمني.',
  dur:'مدة الحصة', d30:'٣٠ دقيقة', d60:'ساعة', d120:'ساعتين', d180:'٣ ساعات', dnone:'من غير حد',
  open:'افتحي الغرفة', opening:'بجهّز الغرفة…',
  ready:'الغرفة جاهزة', readyB:'ابعتِ الرابط ده للطالب. أول ما يفتحه ويدخل، هتشوفيه هنا.',
  link:'رابط الحصة', copy:'📋 نسخ الرابط', copied:'✅ اتنسخ', wa:'📱 إرسال واتساب',
  wait:'مستنية الطالب يدخل…', joined:'دخل', left:'خرج',
  mic:'الميكروفون', cam:'الكاميرا', share:'مشاركة الشاشة', sharing:'بتشاركي شاشتك', stopshare:'إيقاف المشاركة',
  end:'إنهاء الغرفة', close:'إغلاق', min:'تصغير', back:'▶ كل الأدوات',
  you:'إنتي', student:'طالب', n0:'مفيش طلاب', n1:'طالب واحد', nN:'طلاب',
  timeup:'الوقت اللي حددتيه خلص. الغرفة شغالة زي ما هي.',
  ext:'➕ ساعة كمان',
  errNet:'محتاجة إنترنت. الغرفة مش هتفتح من غير نت.',
  errSrv:'مش قادرة أوصل بسيرفر الغرفة. جرّبي تاني بعد شوية.',
  errCode:'الكود ده مشغول، بجرب كود تاني…',
  errMedia:'مفيش صلاحية كاميرا أو ميكروفون. اسمحي بالصلاحية من إعدادات المتصفح وجرّبي تاني.',
  errDenied:'المتصفح رفض إذن الكاميرا والميكروفون. لو مطلعتش نافذة سماح، يبقى الإذن مقفول قبل كده.',
  errDeniedApp:'الإذن مقفول للتطبيق: من إعدادات الموبايل → التطبيقات → سند → الأذونات → الكاميرا والميكروفون → «سماح»، وبعدها اقفلي سند وافتحيه تاني واضغطي «جرّبي تاني». ولو ملقيتيش كاميرا ولا ميكروفون في القايمة دي خالص، يبقى نسخة التطبيق اللي على الجهاز مش بتطلبهم أصلاً: افتحي سند من كروم وثبّتيه من هناك، والغرفة هتشتغل بالكاميرا.',
  errDeniedWeb:'الإذن مقفول للموقع: من علامة القفل 🔒 جنب العنوان → الكاميرا والميكروفون → «سماح»، وبعدها «جرّبي تاني».',
  errNoDev:'مفيش كاميرا أو ميكروفون متاحين على الجهاز ده.',
  errBusy:'الكاميرا أو الميكروفون مشغولين في تطبيق تاني. اقفلي التطبيق التاني وجرّبي تاني.',
  errWebview:'إنتي فاتحة سند جوه تطبيق تاني (فيسبوك أو واتساب أو انستجرام) وده بيمنع الكاميرا. افتحي الرابط في كروم أو سفاري.',
  errWebviewHint:'ولو كنتي فاتحة الرابط من واتساب أو فيسبوك، افتحي سند من الأيقونة على الشاشة الرئيسية.',
  errOther:'حصلت مشكلة في تشغيل الكاميرا.',
  retry:'🔄 جرّبي تاني',
  copyApp:'📋 انسخي رابط سند',
  diag:'نوع الخطأ: ',
  errNoPeer:'المتصفح ده مش حامل مكتبة الاتصال. حدّثي الصفحة.',
  tip:'نصيحة: شاركي نافذة سند نفسها في «مشاركة الشاشة» عشان الطالب يشوف السبورة والألعاب.',
  panel:'الطلاب', chat:'الشات', share2:'مشاركة كتاب أو صورة', send:'إرسال', noChat:'مفيش رسايل لسه', handUp:'رافع إيده', muted:'المايك مقفول', mute:'اقفلي مايك', unmute:'افتحي مايك',
  fileBig:'الملف كبير. أقصى حجم ١٥ ميجا.', fileSent:'اتبعت للطلاب', fileNone:'اختاري ملف صورة أو PDF', fileOpen:'افتحي', sending:'بتبعت…',
  you2:'إنتي', noStud:'لسه مفيش طالب في الغرفة', react:'تفاعل',
  phones:'استخدمي سماعة أو هيدفون أثناء الحصة، عشان صوتك ما يرجعش للطالب تاني.',
  only3:'الأفضل ٣ طلاب أو أقل في الغرفة الواحدة.',
  full:'الغرفة وصلت للحد الأقصى (٦).',
  leave:'الطالب خرج من الحصة', net:'الاتصال بالطالب ضعيف…'
}:{
  tile:'Lesson room',
  ttl:'Lesson room', sub:'Open a room, send the link to your student, and talk with no time limit.',
  dur:'Lesson length', d30:'30 min', d60:'1 hour', d120:'2 hours', d180:'3 hours', dnone:'No limit',
  open:'Open the room', opening:'Opening the room…',
  ready:'Room is open', readyB:'Send this link to your student. When they open it and join, they appear here.',
  link:'Lesson link', copy:'📋 Copy link', copied:'✅ Copied', wa:'📱 Send on WhatsApp',
  wait:'Waiting for the student to join…', joined:'joined', left:'left',
  mic:'Microphone', cam:'Camera', share:'Share screen', sharing:'You are sharing your screen', stopshare:'Stop sharing',
  end:'End room', close:'Close', min:'Minimise', back:'◀ All tools',
  you:'You', student:'Student', n0:'No students', n1:'1 student', nN:'students',
  timeup:'The time you set is over. The room stays open.',
  ext:'➕ Another hour',
  errNet:'This needs the internet. The room cannot open offline.',
  errSrv:'Cannot reach the room server. Try again in a moment.',
  errCode:'That code is taken, trying another…',
  errMedia:'No camera or microphone permission. Allow it in the browser settings and try again.',
  errDenied:'The browser refused camera and microphone. If no prompt appeared, the permission is already blocked.',
  errDeniedApp:'The permission is blocked for the app: phone Settings → Apps → Sanad → Permissions → Camera and Microphone → Allow, then close Sanad, open it again and tap Try again. If there is no camera or microphone in that list at all, this build of the app never asks for them: open Sanad in Chrome and install it from there, and the room gets the camera.',
  errDeniedWeb:'The permission is blocked for the site: tap the lock by the address, set Camera and Microphone to Allow, then tap Try again.',
  errNoDev:'This device has no camera or microphone.',
  errBusy:'The camera or microphone is busy in another app. Close it and try again.',
  errWebview:'You opened Sanad inside another app (Facebook, WhatsApp, Instagram) and that blocks the camera. Open the link in Chrome or Safari.',
  errWebviewHint:'If you opened the link from WhatsApp or Facebook, open Sanad from its icon on the home screen instead.',
  errOther:'The camera could not start.',
  retry:'🔄 Try again',
  copyApp:'📋 Copy the Sanad link',
  diag:'Error type: ',
  errNoPeer:'The connection library did not load. Reload the page.',
  tip:'Tip: in Share screen pick the Sanad window itself, so the student sees the whiteboard and games.',
  panel:'Students', chat:'Chat', share2:'Share a book or image', send:'Send', noChat:'No messages yet', handUp:'Hand raised', muted:'Mic off', mute:'Mute', unmute:'Unmute',
  fileBig:'That file is too big. 15 MB max.', fileSent:'Sent to the students', fileNone:'Pick an image or a PDF', fileOpen:'Open', sending:'Sending…',
  you2:'You', noStud:'No student in the room yet', react:'React',
  phones:'Use headphones during the lesson so your own voice does not come back through the student.',
  only3:'Three students or fewer work best in one room.',
  full:'The room is full (6).',
  leave:'The student left the lesson', net:'Connection to the student is weak…'
};
function $(s,r){return (r||document).querySelector(s)}
function H(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
var tt=null;function toast(m){var e=H('div','sn-toast sn-toast2',m);document.body.appendChild(e);clearTimeout(tt);setTimeout(function(){e.remove()},2600)}

/* ---- licence gate (same rule as the other tools) ---- */
var LIC_TTL=60000,licCache=null,licAt=0;
function b64d(s){s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function licToday(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function licVerify(c){
  return new Promise(function(res){
    if(!c||!c.publicKey)return res(true);
    var raw=null;try{raw=localStorage.getItem('tt.lic.unlock')}catch(e){}
    var code=null;
    if(raw){try{var j=JSON.parse(raw);code=(typeof j==='string')?j:(j&&(j.code||j.unlock||j.key))}catch(e){code=raw}}
    if(!code)return res(false);
    var p=String(code).replace(/\s+/g,'').replace(/^.*unlock=/,'').split('.');
    if(!p[0]||!p[1])return res(false);
    try{
      crypto.subtle.importKey('jwk',c.publicKey,{name:'ECDSA',namedCurve:'P-256'},false,['verify']).then(function(k){
        return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,b64d(p[1]),new TextEncoder().encode(p[0]));
      }).then(function(ok){
        if(!ok)return res(false);
        var exp=NaN;
        try{exp=parseInt(new TextDecoder().decode(b64d(p[0])).split('.')[0],10)}catch(e){}
        res(!(exp>20000000)||exp>=licToday());
      }).catch(function(){res(false)});
    }catch(e){res(false)}
  });
}
function sanadUnlocked(){
  if(licCache!==null&&Date.now()-licAt<LIC_TTL)return Promise.resolve(licCache);
  return new Promise(function(res){
    var done=function(v){licCache=v;licAt=Date.now();res(v)};
    try{
      if(localStorage.getItem('tt.owner.key'))return done(true);
      var cfg=null;try{cfg=JSON.parse(localStorage.getItem('tt.lic.cfg')||'null')}catch(e){}
      if(cfg&&cfg.publicKey)return licVerify(cfg).then(done);
      fetch('license.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(c){
        if(c&&c.publicKey)return licVerify(c).then(done);
        done(true);
      }).catch(function(){done(true)});
    }catch(e){done(true)}
  });
}
function showPaywall(){
  var t=[].slice.call(document.querySelectorAll('.tt-home .tt-tile')).filter(function(e){return !e.classList.contains('sn-xt')})[0];
  if(t){t.click();return true}
  return false;
}
function lockPanel(){
  if($('.sn-lock'))return;
  var w=H('div','sn-lock');w.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(15,61,94,.55);display:flex;align-items:center;justify-content:center;padding:18px';
  var c=H('div','sn-lockcard');c.style.cssText='background:#fffdfa;color:#1f2937;border-radius:20px;max-width:340px;width:100%;padding:20px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.3);font:16px system-ui,sans-serif';
  var h=H('div','','\u{1F512} '+(AR?'الأداة للمشتركين':'Subscribers only'));h.style.cssText='font-weight:800;font-size:19px;color:#14553f;margin-bottom:8px';
  var p1=H('div','',AR?'الأداة دي ضمن أدوات سند للمشتركين. اشتركي مرة واحدة وتفتح كل الأدوات على جهازك.':'This tool is part of Sanad for subscribers. Subscribe once and every tool unlocks on your device.');
  p1.style.cssText='line-height:1.8;margin-bottom:14px';
  var b=H('button','sn-b sn-main',AR?'الاشتراك في سند':'Subscribe to Sanad');b.type='button';b.style.cssText='width:100%;background:#14553f;color:#fff;border:0;border-radius:12px;padding:12px;font:800 16px system-ui,sans-serif;cursor:pointer';
  b.onclick=function(){w.remove();if(!showPaywall())location.href='app.html'};
  var x=H('button','sn-b',AR?'إغلاق':'Close');x.type='button';x.style.cssText='width:100%;margin-top:8px;background:#fff;color:#374151;border:1px solid #cbd5e1;border-radius:12px;padding:10px;font:600 15px system-ui,sans-serif;cursor:pointer';
  x.onclick=function(){w.remove()};
  c.appendChild(h);c.appendChild(p1);c.appendChild(b);c.appendChild(x);w.appendChild(c);document.body.appendChild(w);
}

/* ---- config ---- */
var CODE_ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
var MAX_STUDENTS=6;
var BASE_URL=(function(){var p=location.pathname.replace(/[^\/]*$/,'');return location.origin+p})();
var iceExtra=[];
function iceServers(){
  var s=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
  if(iceExtra.length)s=s.concat(iceExtra);
  try{var extra=JSON.parse(localStorage.getItem('sn.room.ice')||'null');if(extra&&extra.length)s=s.concat(extra)}catch(e){}
  return s;
}
/* relay servers come from turn.json next to the app, so they reach every teacher
   without any setting on her device. Missing or broken file = direct connection only. */
function loadIce(){
  return fetch('turn.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(cfg){
    if(!cfg)return;
    if(cfg.iceServers&&cfg.iceServers.length){iceExtra=cfg.iceServers;return}
    if(cfg.url)return fetch(cfg.url,{cache:'no-store'}).then(function(r){return r.json()}).then(function(a){if(a&&a.length)iceExtra=a}).catch(function(){});
  }).catch(function(){});
}
function peerOpts(){
  return {debug:0, config:{iceServers:iceServers(), sdpSemantics:'unified-plan', bundlePolicy:'max-bundle'}};
}
function makeCode(){
  var a=new Uint8Array(6);crypto.getRandomValues(a);var s='';
  for(var i=0;i<6;i++)s+=CODE_ABC[a[i]%CODE_ABC.length];
  return s;
}
function peerIdFor(code){return 'sanad-room-'+code}

/* ---- state ---- */
var room=null; /* {code,peer,stream,disp,students:{},dur,endAt,screen:false,muted:false,camOff:false} */
var dock=null,setupEl=null;

function isStandalone(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}}
function stopStream(st){try{st.getTracks().forEach(function(t){t.stop()})}catch(e){}}
/* the message comes from the real error only; nothing is inferred from the user agent */
function mediaMsg(e){
  var n=(e&&(e.name||''))+'';
  if(n==='NotFoundError'||n==='DevicesNotFoundError')return X.errNoDev;
  if(n==='NotReadableError'||n==='TrackStartError')return X.errBusy;
  if(n==='NotAllowedError'||n==='PermissionDeniedError'||n==='SecurityError'||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    return X.errDenied+' '+(isStandalone()?X.errDeniedApp:X.errDeniedWeb);
  }
  return X.errOther;
}
/* shown in place of the setup form when the camera/mic could not start */
function mediaError(body,e,go){
  if(go){go.disabled=false;go.textContent=X.open}
  var old=$('.sn-room-err',body);if(old)old.remove();
  var w=H('div','sn-room-err');
  w.style.cssText='background:#fef2f2;border:1px solid #fecaca;color:#991b1b;border-radius:14px;padding:14px;margin-top:12px;font:15px system-ui,sans-serif;line-height:1.8';
  w.appendChild(H('div','',mediaMsg(e)));
  var row=H('div','');row.style.cssText='display:flex;gap:8px;margin-top:10px;flex-wrap:wrap';
  var r=H('button','sn-b sn-main',X.retry);r.type='button';
  r.onclick=function(){w.remove();if(go)go.click()};
  row.appendChild(r);
  w.appendChild(row);
  var d=H('div','',X.diag+((e&&e.name)||'—')+' · '+(isStandalone()?'app':'browser'));
  d.style.cssText='font-size:12px;opacity:.75;margin-top:8px';
  w.appendChild(d);
  body.appendChild(w);
}

/* ---- setup screen ---- */
function openSetup(){
  closeSetup();
  var o=H('div','sn-tool');o.setAttribute('role','dialog');o.dir=AR?'rtl':'ltr';
  var bar=H('div','sn-tbar');var bk=H('button','sn-tback',X.back);bk.type='button';bk.onclick=closeSetup;
  var nm=H('strong','sn-tname','\u{1F3A5} '+X.ttl);bar.appendChild(bk);bar.appendChild(nm);
  var body=H('div','sn-tbody');o.appendChild(bar);o.appendChild(body);document.body.appendChild(o);setupEl=o;

  body.appendChild(H('p','sn-hint',X.sub));
  body.appendChild(H('div','sn-lab',X.dur));
  var row=H('div','sn-row');var chosen=60;var btns=[];
  [[30,X.d30],[60,X.d60],[120,X.d120],[180,X.d180],[0,X.dnone]].forEach(function(p){
    var b=H('button','sn-b'+(p[0]===60?' sn-on':''),p[1]);b.type='button';
    b.onclick=function(){chosen=p[0];btns.forEach(function(x){x.classList.remove('sn-on')});b.classList.add('sn-on')};
    btns.push(b);row.appendChild(b);
  });
  body.appendChild(row);
  var go=H('button','sn-b sn-main',X.open);go.type='button';go.style.cssText='margin-top:14px';
  var out=H('div','');body.appendChild(go);body.appendChild(out);
  go.onclick=function(){
    /* the camera/mic call happens inside the tap itself: on phones the prompt only
       shows when getUserMedia runs during the gesture. Never pre-check and skip it. */
    var mediaP=getMedia();
    mediaP.catch(function(e){mediaError(body,e,go)});
    go.disabled=true;go.textContent=X.opening;
    sanadUnlocked().then(function(ok){
      if(!ok){mediaP.then(stopStream,function(){});go.disabled=false;go.textContent=X.open;if(!showPaywall())lockPanel();return}
      if(!window.Peer){mediaP.then(stopStream,function(){});go.disabled=false;go.textContent=X.open;toast(X.errNoPeer);return}
      if(!navigator.onLine){mediaP.then(stopStream,function(){});go.disabled=false;go.textContent=X.open;toast(X.errNet);return}
      return loadIce().then(function(){return mediaP}).then(function(stream){startRoom(chosen,body,go,stream)}).catch(function(e){mediaError(body,e,go)});
    });
  };
}
function closeSetup(){if(setupEl){setupEl.remove();setupEl=null}}

/* ---- create the room ---- */
var roomTries=0;
function startRoom(dur,body,go,stream){
  (function(){
    var code=makeCode();
    var peer=new window.Peer(peerIdFor(code),peerOpts());
    room={code:code,peer:peer,stream:stream,students:{},dur:dur,startedAt:Date.now(),screen:false,muted:false,camOff:false};
    peer.on('open',function(){
      if(!room||room.peer!==peer)return;
      closeSetup();
      showDock();
      paintReady();
      showReadyCard();
    });
    peer.on('call',onIncoming);
    peer.on('connection',onDataConn);
    peer.on('error',function(err){
      if(!room)return;
      var t=err&&err.type;
      if(t==='unavailable-id'){
        try{peer.destroy()}catch(e){}
        room=null;
        roomTries++;if(roomTries>4){toast(X.errSrv);return}
        startRoom(dur,body,go,stream);return;
      }
      if(t==='peer-unavailable')return;
      toast(t==='network'||t==='server-error'||t==='socket-error'?X.errSrv:('⚠️ '+(err&&err.message||t)));
    });
    peer.on('disconnected',function(){try{peer.reconnect()}catch(e){}});
  })();
}
function getMedia(){
  var want={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},
            video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:24,max:30},facingMode:'user'}};
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)
    return Promise.reject(new Error('no gum'));
  return navigator.mediaDevices.getUserMedia(want).catch(function(e){
    if(e&&(e.name==='NotAllowedError'||e.name==='NotFoundError'||e.name==='NotReadableError'))return Promise.reject(e);
    return navigator.mediaDevices.getUserMedia({audio:true,video:false});
  });
}

/* ---- incoming students ---- */
function ensureStudent(id,name){
  if(!room)return null;
  var st=room.students[id];
  if(!st){st=room.students[id]={name:name||X.student,call:null,stream:null,conn:null,hand:false,muted:false};paintPanel()}
  else if(name)st.name=name;
  return st;
}
function onDataConn(conn){
  if(!room)return;
  var nm=(conn.metadata&&conn.metadata.name)||X.student;
  var st=ensureStudent(conn.peer,nm);
  if(!st)return;
  st.conn=conn;
  conn.on('data',function(d){handleMsg(conn.peer,d)});
  conn.on('close',function(){if(st)st.conn=null;paintPanel()});
  conn.on('error',function(){});
  paintPanel();
}
function sendTo(id,obj){
  if(!room)return false;
  var st=room.students[id];
  if(!st||!st.conn||!st.conn.open)return false;
  try{st.conn.send(obj);return true}catch(e){return false}
}
function broadcast(obj){
  if(!room)return 0;var n=0;
  Object.keys(room.students).forEach(function(id){if(sendTo(id,obj))n++});
  return n;
}
function handleMsg(id,d){
  if(!room||!d||!d.t)return;
  var st=room.students[id];if(!st)return;
  if(d.t==='hand'){st.hand=!!d.up;paintPanel();toast((st.name||X.student)+' '+(st.hand?('✋ '+X.handUp):'—'));return}
  if(d.t==='react'){toast((st.name||X.student)+' '+d.e);return}
  if(d.t==='chat'){addChat(st.name||X.student,d.text,false);return}
}
function onIncoming(call){
  if(!room)return;
  var ids=Object.keys(room.students);
  if(ids.length>=MAX_STUDENTS){try{call.close()}catch(e){};toast(X.full);return}
  var name=(call.metadata&&call.metadata.name)||X.student;
  var send=room.screen&&room.disp?screenStream():room.stream;
  call.answer(send);
  var st=ensureStudent(call.peer,name);if(!st)return;st.call=call;
  call.on('stream',function(s){var st=room&&room.students[call.peer];if(!st)return;st.stream=s;paintDock();syncKids();joinAlert(st.name||name);paintPanel()});
  call.on('close',function(){dropStudent(call.peer,true)});
  call.on('error',function(){dropStudent(call.peer,true)});
  paintDock();
}
function dropStudent(id,announce){
  if(!room||!room.students[id])return;
  var nm=room.students[id].name;
  try{if(room.students[id].conn)room.students[id].conn.close()}catch(e){}
  delete room.students[id];
  if(announce)toast(nm+' '+X.left);
  paintDock();syncKids();
}
function screenStream(){return room&&room.disp?room.disp:null}

/* ---- dock ---- */
function showDock(){
  if(dock)return;
  var d=H('div','sn-room-dock');d.dir=AR?'rtl':'ltr';
  d.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147482900;background:#0f3d5e;color:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.35);padding:8px;display:flex;gap:8px;align-items:center;font:14px system-ui,sans-serif;max-width:calc(100vw - 20px);flex-wrap:wrap';
  var prev=H('video','sn-room-prev');prev.autoplay=true;prev.muted=true;prev.playsInline=true;
  prev.style.cssText='width:96px;height:64px;object-fit:cover;border-radius:10px;background:#000;transform:scaleX(-1)';
  prev.setAttribute('aria-label',X.you);
  var col=H('div','');col.style.cssText='display:flex;flex-direction:column;gap:4px;min-width:120px';
  var line1=H('div','sn-room-line','🔴 '+X.ttl);line1.style.cssText='font-weight:800;font-size:13px;white-space:nowrap';
  var line2=H('div','sn-room-count',X.n0);line2.style.cssText='font-size:12px;opacity:.9;white-space:nowrap';
  var timer=H('div','sn-room-timer','');timer.style.cssText='font-weight:800;font-size:13px;color:#fde68a;white-space:nowrap';
  col.appendChild(line1);col.appendChild(line2);col.appendChild(timer);
  var btns=H('div','');btns.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
  function tb(txt,label,on){var b=H('button','sn-room-b',txt);b.type='button';b.title=label;b.setAttribute('aria-label',label);
    b.style.cssText='background:#ffffff1a;color:#fff;border:1px solid #ffffff40;border-radius:10px;padding:6px 9px;font-size:15px;cursor:pointer;min-height:36px;min-width:36px';
    b.onclick=function(){on(b)};btns.appendChild(b);return b}
  var micB=tb('\u{1F3A4}',X.mic,toggleMic);
  var camB=tb('\u{1F4F7}',X.cam,toggleCam);
  var shB=tb('\u{1F5A5}\uFE0F',X.share,toggleShare);
  var lkB=tb('\u{1F517}',X.link,function(){showReadyCard()});
  var pnB=tb('\u{1F465}',X.panel,function(){togglePanel('students')});
  var chB=tb('\u{1F4AC}',X.chat,function(){togglePanel('chat')});
  var flB=tb('\u{1F4CE}',X.share2,pickFile);
  var endB=tb('⏹\uFE0F',X.end,endRoom);
  endB.style.background='#b91c1c';endB.style.borderColor='#ef4444';
  var kids=H('div','sn-room-kids');kids.style.cssText='display:flex;gap:4px;align-items:center';
  var notice=H('div','sn-room-notice');notice.style.cssText='display:none;background:#14553f;color:#fff;border-radius:10px;padding:6px 10px;font-weight:800;font-size:13px';
  d.appendChild(prev);d.appendChild(kids);d.appendChild(col);d.appendChild(btns);d.appendChild(notice);
  document.body.appendChild(dock=d);
  if(room&&room.stream){try{prev.srcObject=room.stream;prev.play().catch(function(){})}catch(e){}}
  setInterval(tickTimer,1000);
  tickTimer();
  if(!window.__snRoomGuard){
    window.__snRoomGuard=setInterval(function(){try{sessionStorage.setItem('sw.rl',''+Date.now())}catch(e){}},10000);
  }
}


/* ---- students panel + chat ---- */
var panelEl=null,panelTab='students',chatLog=[];
function togglePanel(tab){
  if(panelEl&&(!tab||tab===panelTab)){panelEl.remove();panelEl=null;return}
  panelTab=tab||panelTab;
  if(panelEl){panelEl.remove();panelEl=null}
  var w=H('div','sn-room-panel');w.dir=AR?'rtl':'ltr';
  w.style.cssText='position:fixed;left:0;top:0;bottom:0;width:min(340px,88vw);z-index:2147482940;background:#fffdfa;color:#1f2937;box-shadow:8px 0 30px rgba(0,0,0,.25);display:flex;flex-direction:column;font:15px system-ui,sans-serif';
  var head=H('div','');head.style.cssText='display:flex;gap:6px;padding:10px;border-bottom:1px solid #e5e7eb;align-items:center';
  function tabBtn(txt,key){var b=H('button','',txt);b.type='button';
    b.style.cssText='flex:1;border:0;border-radius:10px;padding:9px;font:800 14px system-ui,sans-serif;cursor:pointer;background:'+(panelTab===key?'#14553f':'#eef2f7')+';color:'+(panelTab===key?'#fff':'#14553f');
    b.onclick=function(){panelTab=key;togglePanel(key);togglePanel(key)};head.appendChild(b)}
  tabBtn('\u{1F465} '+X.panel,'students');tabBtn('\u{1F4AC} '+X.chat,'chat');
  var x=H('button','','✕');x.type='button';x.style.cssText='border:0;background:transparent;font-size:18px;cursor:pointer;padding:4px 8px';
  x.onclick=function(){if(panelEl){panelEl.remove();panelEl=null}};head.appendChild(x);
  var body=H('div','sn-room-pbody');body.style.cssText='flex:1;overflow:auto;padding:10px';
  w.appendChild(head);w.appendChild(body);document.body.appendChild(w);panelEl=w;
  paintPanel();
}
function paintPanel(){
  if(!panelEl||!room)return;
  var body=$('.sn-room-pbody',panelEl);if(!body)return;
  body.innerHTML='';
  if(panelTab==='chat'){
    chatLog.forEach(function(m){
      var r=H('div','');r.style.cssText='margin-bottom:8px;display:flex;flex-direction:column;align-items:'+(m.mine?'flex-start':'flex-end');
      var b=H('div','',m.text);b.style.cssText='background:'+(m.mine?'#dcfce7':'#eef2f7')+';border-radius:12px;padding:8px 10px;max-width:85%;white-space:pre-wrap';
      var n=H('div','',m.who);n.style.cssText='font-size:11px;color:#6b7280;margin:2px 4px';
      r.appendChild(n);r.appendChild(b);body.appendChild(r);
    });
    if(!chatLog.length)body.appendChild(H('div','',X.noChat)).style.cssText='color:#9ca3af;text-align:center;margin-top:20px';
    var row=H('div','');row.style.cssText='display:flex;gap:6px;padding:8px;border-top:1px solid #e5e7eb';
    var inp=H('input','');inp.placeholder=X.chat;inp.style.cssText='flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:9px;font:15px system-ui,sans-serif';
    var sb=H('button','',X.send);sb.type='button';sb.style.cssText='border:0;border-radius:10px;background:#14553f;color:#fff;padding:9px 14px;font:800 14px system-ui,sans-serif;cursor:pointer';
    function send(){var t=(inp.value||'').trim();if(!t)return;addChat(X.you2,t,true);broadcast({t:'chat',text:t});inp.value='';}
    sb.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter')send()};
    row.appendChild(inp);row.appendChild(sb);panelEl.appendChild(row);
    return;
  }
  var ids=Object.keys(room.students);
  if(!ids.length){var e=H('div','',X.noStud);e.style.cssText='color:#9ca3af;text-align:center;margin-top:20px';body.appendChild(e);return}
  ids.forEach(function(id){
    var st=room.students[id];
    var r=H('div','');r.style.cssText='display:flex;align-items:center;gap:8px;padding:10px;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:8px';
    var nm=H('div','',(st.name||X.student)+(st.hand?' ✋':''));
    nm.style.cssText='flex:1;font-weight:800';
    if(st.hand){nm.style.color='#b45309'}
    var mb=H('button','',st.muted?X.unmute:X.mute);mb.type='button';
    mb.style.cssText='border:1px solid #cbd5e1;background:'+(st.muted?'#fef3c7':'#fff')+';color:#14553f;border-radius:10px;padding:6px 10px;font:700 13px system-ui,sans-serif;cursor:pointer';
    mb.onclick=function(){st.muted=!st.muted;sendTo(id,{t:'mute',on:st.muted});paintPanel()};
    r.appendChild(nm);r.appendChild(mb);body.appendChild(r);
  });
}
function addChat(who,text,mine){
  chatLog.push({who:who,text:text,mine:!!mine});
  if(chatLog.length>200)chatLog.shift();
  if(panelEl&&panelTab==='chat')paintPanel();
  else if(!mine)toast('💬 '+who+': '+text);
}
function pickFile(){
  if(!room)return;
  var inp=document.getElementById('sn-room-file');
  if(!inp){
    inp=document.createElement('input');inp.type='file';inp.id='sn-room-file';
    inp.accept='image/*,application/pdf';inp.style.display='none';document.body.appendChild(inp);
    inp.onchange=function(){var f=inp.files&&inp.files[0];inp.value='';if(f)sendFile(f)};
  }
  inp.click();
}
function sendFile(file){
  if(!room)return;
  if(!file.type||!(/^image\//.test(file.type)||file.type==='application/pdf')){toast(X.fileNone);return}
  if(file.size>15*1024*1024){toast(X.fileBig);return}
  toast(X.sending);
  var rd=new FileReader();
  rd.onload=function(){
    var buf=rd.result,CH=16000,total=Math.ceil(buf.byteLength/CH),fid='f'+Date.now();
    var n=0;
    Object.keys(room.students).forEach(function(id){
      var st=room.students[id];if(!st.conn||!st.conn.open)return;
      st.conn.send({t:'file-begin',id:fid,name:file.name,mime:file.type,size:buf.byteLength,chunks:total});
      for(var i=0;i<total;i++)st.conn.send({t:'file-chunk',id:fid,i:i,data:buf.slice(i*CH,(i+1)*CH)});
      st.conn.send({t:'file-end',id:fid});
      n++;
    });
    toast(n?('📎 '+X.fileSent):X.noStud);
  };
  rd.readAsArrayBuffer(file);
}
/* ---- join alert: sound + visible notice ---- */
function ding(){
  try{
    var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    var c=new A(),t=c.currentTime;
    [880,1180].forEach(function(f,i){
      var o=c.createOscillator(),g=c.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t+i*0.16);
      g.gain.exponentialRampToValueAtTime(0.16,t+i*0.16+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.16+0.28);
      o.connect(g);g.connect(c.destination);o.start(t+i*0.16);o.stop(t+i*0.16+0.3);
    });
    setTimeout(function(){try{c.close()}catch(e){}},1200);
  }catch(e){}
}
function joinAlert(name){
  ding();
  if(!dock)return;
  var n=$('.sn-room-notice',dock);if(!n)return;
  n.textContent='✅ '+(name||X.student)+' '+(AR?'دخل الحصة':'joined the lesson');
  n.style.display='';
  clearTimeout(n.__t);n.__t=setTimeout(function(){n.style.display='none'},7000);
}

/* ---- link card ---- */
var readyEl=null;
function roomLink(){return BASE_URL+'join.html?r='+room.code}
function showReadyCard(){
  if(!room)return;
  if(readyEl){readyEl.remove();readyEl=null}
  var w=H('div','sn-room-ready');w.dir=AR?'rtl':'ltr';
  w.style.cssText='position:fixed;inset:0;z-index:2147482950;background:rgba(15,61,94,.55);display:flex;align-items:center;justify-content:center;padding:16px';
  var c=H('div','');c.style.cssText='background:#fffdfa;color:#1f2937;border-radius:20px;max-width:420px;width:100%;padding:20px;box-shadow:0 16px 44px rgba(0,0,0,.35);font:16px system-ui,sans-serif;text-align:center';
  c.appendChild(H('div','','\u{1F3A5} '+X.ready)).style.cssText='font-weight:800;font-size:20px;color:#14553f;margin-bottom:6px';
  var p=H('div','',X.readyB);p.style.cssText='line-height:1.8;margin-bottom:12px;color:#374151;font-size:15px';
  c.appendChild(p);
  var inp=H('input','');inp.value=roomLink();inp.readOnly=true;
  inp.style.cssText='width:100%;direction:ltr;text-align:center;border:1px solid #cbd5e1;border-radius:12px;padding:11px;font:15px system-ui,sans-serif;margin-bottom:10px;background:#f8fafc;color:#0f172a';
  inp.onfocus=function(){inp.select()};
  c.appendChild(inp);
  var row=H('div','');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
  var cp=H('button','',X.copy);cp.type='button';
  cp.style.cssText='flex:1;min-width:140px;background:#14553f;color:#fff;border:0;border-radius:12px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer';
  cp.onclick=function(){
    var done=function(ok){cp.textContent=ok?X.copied:X.copy;setTimeout(function(){cp.textContent=X.copy},1800)};
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(roomLink()).then(function(){done(true)},function(){inp.select();done(false)});
    else{try{inp.select();document.execCommand('copy');done(true)}catch(e){done(false)}}
  };
  var wa=H('button','',X.wa);wa.type='button';
  wa.style.cssText='flex:1;min-width:140px;background:#25D366;color:#fff;border:0;border-radius:12px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer';
  wa.onclick=function(){
    var msg=(AR?'حصة سند\nافتح الرابط ده وادخل الحصة:\n':'Sanad lesson\nOpen this link to join:\n')+roomLink();
    window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank');
  };
  row.appendChild(cp);row.appendChild(wa);c.appendChild(row);
  var tip=H('div','',X.tip);tip.style.cssText='font-size:13px;line-height:1.7;color:#4b5563;margin-top:12px';
  c.appendChild(tip);
  var ph=H('div','',X.phones);ph.style.cssText='font-size:13px;line-height:1.7;color:#4b5563;margin-top:4px';
  c.appendChild(ph);
  var x=H('button','',X.close);x.type='button';
  x.style.cssText='margin-top:10px;width:100%;background:#fff;color:#374151;border:1px solid #cbd5e1;border-radius:12px;padding:11px;font:600 15px system-ui,sans-serif;cursor:pointer';
  x.onclick=function(){w.remove();readyEl=null};
  c.appendChild(x);
  w.appendChild(c);w.onclick=function(e){if(e.target===w){w.remove();readyEl=null}};
  document.body.appendChild(w);readyEl=w;
}

function syncKids(){
  if(!dock||!room)return;
  var box=$('.sn-room-kids',dock);if(!box)return;
  var ids=Object.keys(room.students);
  [].slice.call(box.querySelectorAll('video')).forEach(function(v){
    if(ids.indexOf(v.getAttribute('data-id'))<0)v.remove();
  });
  var shown=0;
  ids.forEach(function(id){
    var st=room.students[id];if(!st||!st.stream)return;
    if(shown>=3)return;shown++;
    var v=box.querySelector('video[data-id="'+id+'"]');
    if(!v){
      v=H('video','sn-room-kid');v.setAttribute('data-id',id);v.autoplay=true;v.playsInline=true;
      v.title=st.name||X.student;
      v.style.cssText='width:72px;height:54px;object-fit:cover;border-radius:8px;background:#000;border:1px solid #ffffff33';
      box.appendChild(v);
    }
    if(v.srcObject!==st.stream){v.srcObject=st.stream;try{v.play().catch(function(){})}catch(e){}}
  });
}
function paintReady(){paintDock();if(setupEl)closeSetup()}
function paintDock(){
  if(!dock||!room)return;
  var n=Object.keys(room.students).length;
  var c=$('.sn-room-count',dock);if(c)c.textContent=n===0?X.n0:(n===1?X.n1:(n+' '+X.nN));
  var pv=$('.sn-room-prev',dock);
  if(pv){
    if(room.screen&&room.disp){try{pv.srcObject=room.disp;pv.style.transform='none'}catch(e){}}
    else{try{pv.srcObject=room.stream;pv.style.transform='scaleX(-1)'}catch(e){}}
    try{pv.play().catch(function(){})}catch(e){}
  }
}
function tickTimer(){
  if(!dock||!room)return;
  var t=$('.sn-room-timer',dock);if(!t)return;
  var el=Math.floor((Date.now()-room.startedAt)/1000);
  var txt=fmt(el);
  if(room.dur){var left=room.dur*60-el;txt=(left>0?'⏳ ':'⏰ ')+fmt(Math.abs(left))+(left>0?'':' — '+X.timeup);
    if(left<=0&&!room.extShown){room.extShown=true;toast(X.timeup)}}
  else txt='♾️ '+fmt(el);
  if(t.textContent!==txt)t.textContent=txt;
}
function fmt(s){var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x}

/* ---- controls ---- */
function toggleMic(b){
  if(!room)return;
  room.muted=!room.muted;
  room.stream.getAudioTracks().forEach(function(t){t.enabled=!room.muted});
  b.style.opacity=room.muted?'.45':'1';b.textContent=room.muted?'\u{1F507}':'\u{1F3A4}';
}
function toggleCam(b){
  if(!room)return;
  if(room.screen){toast(X.sharing);return}
  room.camOff=!room.camOff;
  room.stream.getVideoTracks().forEach(function(t){t.enabled=!room.camOff});
  b.style.opacity=room.camOff?'.45':'1';b.textContent=room.camOff?'\u{1F6AB}':'\u{1F4F7}';
}
function toggleShare(b){
  if(!room)return;
  if(room.screen)return stopShare(b);
  if(!navigator.mediaDevices.getDisplayMedia){toast(X.errMedia);return}
  navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:10,max:15},width:{ideal:1920}},audio:false}).then(function(ds){
    room.disp=ds;room.screen=true;
    var vt=ds.getVideoTracks()[0];
    if(vt)vt.onended=function(){stopShare(b)};
    eachCall(function(pc){
      var snd=pc.getSenders().filter(function(s){return s.track&&s.track.kind==='video'})[0];
      if(snd)try{snd.replaceTrack(vt)}catch(e){}
    });
    b.textContent='⏹ '+X.stopshare;b.style.background='#14553f';
    paintDock();toast(X.tip);
  }).catch(function(){toast(X.errMedia)});
}
function stopShare(b){
  if(!room||!room.screen)return;
  room.screen=false;
  var vt=room.stream.getVideoTracks()[0];
  eachCall(function(pc){
    var snd=pc.getSenders().filter(function(s){return s.track&&s.track.kind==='video'})[0];
    if(snd&&vt)try{snd.replaceTrack(vt)}catch(e){}
  });
  if(room.disp){room.disp.getTracks().forEach(function(t){try{t.stop()}catch(e){}});room.disp=null}
  if(b){b.textContent='\u{1F5A5}\uFE0F';b.style.background='#ffffff1a'}
  paintDock();
}
function eachCall(fn){
  if(!room)return;
  Object.keys(room.students).forEach(function(id){
    var st=room.students[id];if(!st||!st.call)return;
    var pc=st.call.peerConnection;if(pc)fn(pc,st);
  });
}
function endRoom(){
  if(!room){if(dock){dock.remove();dock=null}return}
  try{Object.keys(room.students).forEach(function(id){try{room.students[id].call.close()}catch(e){}})}catch(e){}
  try{if(room.disp)room.disp.getTracks().forEach(function(t){t.stop()})}catch(e){}
  try{room.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
  try{room.peer.destroy()}catch(e){}
  room=null;if(dock){dock.remove();dock=null}if(panelEl){panelEl.remove();panelEl=null}
  if(window.__snRoomGuard){clearInterval(window.__snRoomGuard);window.__snRoomGuard=null}
  toast(AR?'اتقفلت الغرفة':'Room closed');
}

/* ---- home tile ---- */
function home(){
  var h=$('.tt-home');if(!h)return;
  if(!h.querySelector('.sn-room-tile')){
    var t=H('button','tt-tile sn-xt sn-room-tile');t.type='button';
    var a=H('span','tt-tile-ic','\u{1F3A5}');a.setAttribute('aria-hidden','true');
    t.appendChild(a);t.appendChild(H('span','tt-tile-n',X.tile));
    t.onclick=function(ev){
      if(ev&&ev.preventDefault)ev.preventDefault();
      if(room){showDock();return false}
      sanadUnlocked().then(function(ok){
        if(!ok){if(!showPaywall())lockPanel();return}
        openSetup();
      });
      return false;
    };
    h.appendChild(t);
  }
  var act=$('.tt-modes button.tt-on');var allMode=!act||/كل الأدوات|All tools/i.test(act.textContent);
  var tile=$('.sn-room-tile',h);if(tile)tile.style.display=allMode?'':'none';
}
var busy=false;
new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){busy=false;try{home()}catch(e){}},80)}).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener('beforeunload',function(){try{if(room){room.stream.getTracks().forEach(function(t){t.stop()});room.peer.destroy()}}catch(e){}});
home();
})();
