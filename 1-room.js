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
  speakOn:'\u{1F399} اسمحي له يتكلم', speakOff:'\u{1F507} اقفلي مايكه',
  bigNote:'غرفة كبيرة: الطلاب بيشوفوك ويسمعوك، ومحدش بيبعت كاميرا ولا مايك غير لما تسمحي له.',
  treeNote:'الفصل الكبير بيوصل من غير أي دقايق مدفوعة: إنتي بتبعتي البث لشوية طلاب، وكل واحد فيهم بيوصّله لشوية كمان. محدش بياخد كاميرا ولا مايك غير لما تسمحي له.',
  treeWho:'بيوصّلوا البث', treeDeep:'أقصى مسافة',
  relayOne:'⚠️ طالب واحد مش قادر يوصل له البث من غير الخدمة المدفوعة، وبيتحسب من باقة أجورا',
  relayN:'⚠️ {n} طلاب مش قادرين يوصل لهم البث من غير الخدمة المدفوعة، وبيتحسبوا من باقة أجورا',
  onRelay:'على الخدمة المدفوعة',
  fileBig:'الملف كبير. أقصى حجم ١٥ ميجا.', fileSent:'اتبعت للطلاب', fileNone:'اختاري ملف صورة أو PDF', fileOpen:'افتحي', sending:'بتبعت…',
  you2:'إنتي', noStud:'لسه مفيش طالب في الغرفة', react:'تفاعل',
  phones:'استخدمي سماعة أو هيدفون أثناء الحصة، عشان صوتك ما يرجعش للطالب تاني.',
  only3:'الأفضل ٣ طلاب أو أقل في الغرفة الواحدة.',
  full:'الغرفة وصلت للحد الأقصى.',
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
  speakOn:'\u{1F399} Let them speak', speakOff:'\u{1F507} Stop their mic',
  bigNote:'Big room: the students see and hear you, and nobody sends camera or mic unless you allow it.',
  treeNote:'A large class costs nothing: you send your stream to a few students, and each of them passes it on to a few more. Nobody sends camera or mic unless you allow it.',
  treeWho:'Passing it on', treeDeep:'Deepest hop',
  relayOne:'⚠️ One student could not get the stream without the paid relay, and is using Agora minutes',
  relayN:'⚠️ {n} students could not get the stream without the paid relay, and are using Agora minutes',
  onRelay:'On the paid relay',
  fileBig:'That file is too big. 15 MB max.', fileSent:'Sent to the students', fileNone:'Pick an image or a PDF', fileOpen:'Open', sending:'Sending…',
  you2:'You', noStud:'No student in the room yet', react:'React',
  phones:'Use headphones during the lesson so your own voice does not come back through the student.',
  only3:'Three students or fewer work best in one room.',
  full:'The room is full.',
  leave:'The student left the lesson', net:'Connection to the student is weak…'
};
function $(s,r){return (r||document).querySelector(s)}
function H(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
/* ---- notes must never be reachable or visible to a student ---- */
function snNotesClose(){
  var did=false;
  try{if(window.snNotesApi&&window.snNotesApi.close){did=!!window.snNotesApi.close()}}catch(e){}
  try{if(window.nw&&!window.nw.closed){window.nw.close();did=true}}catch(e){}
  try{var f=document.querySelector('.sn-nf');if(f){f.style.display='none';f.setAttribute('aria-hidden','true')}}catch(e){}
  return did;
}
function snNotesLock(on){try{if(window.snNotesApi&&window.snNotesApi.lock)window.snNotesApi.lock(!!on)}catch(e){}}
function snNotesIsOpen(){try{return !!(window.snNotesApi&&window.snNotesApi.isOpen&&window.snNotesApi.isOpen())}catch(e){return false}}
function snLessonFlag(on){try{document.body.classList.toggle('sn-lesson',!!on)}catch(e){}}
function snSharingFlag(on){try{document.body.classList.toggle('sn-sharing',!!on)}catch(e){}}
function snFullShare(on){try{document.body.classList.toggle('sn-share-full',!!on)}catch(e){}}
/* notes stay usable in a lesson; the guard only fires when the whole screen is being shared */
(function(){try{var s=document.createElement('style');s.id='sn-notes-guard';
  s.textContent='body.sn-share-full .sn-nf{display:none!important;visibility:hidden!important;pointer-events:none!important;opacity:0!important}';
  (document.head||document.documentElement).appendChild(s)}catch(e){}})();
/* the share must be the Sanad surface, not the desktop: ask the browser for this tab only */
function snShareOpts(){
  return {video:{frameRate:{ideal:10,max:15},width:{ideal:1920}},audio:false,
    selfBrowserSurface:'include',surfaceSwitching:'exclude',preferCurrentTab:true,
    monitorTypeSurfaces:'exclude',systemAudio:'exclude'};
}
function snWarn(msg){
  try{var w=document.getElementById('sn-share-warn');
    if(!w){w=document.createElement('div');w.id='sn-share-warn';w.dir='rtl';
      w.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:2147482970;background:#7f1d1d;color:#fff;border:2px solid #ef4444;border-radius:12px;padding:10px 12px;font:700 13px/1.7 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.45)';
      document.body.appendChild(w)}
    w.textContent=msg}catch(e){}
}
function snWarnOff(){try{var w=document.getElementById('sn-share-warn');if(w)w.remove()}catch(e){}}
/* ---- proof that the captured surface really is this room ----
   The notes window is a 'window' too, so the surface type alone proves nothing:
   picking the notes window in the picker reports 'window' and would publish it.
   So the room flashes a marker only it has, and the first frames of the captured
   track must contain it. No marker = not this room = notes closed through the real
   handle, locked for the whole share, and nothing published until she confirms. */
/* a two-colour checkerboard: a dense green+blue block this close together cannot
   come from a camera, a page, or anything else that is not this marker */
var SN_MARK_A='rgb(0,255,1)',SN_MARK_B='rgb(0,0,255)';
var snFailReason='surface';
function snMarkEl(){
  var m=document.getElementById('sn-room-mark');
  if(!m){
    m=document.createElement('div');m.id='sn-room-mark';m.setAttribute('aria-hidden','true');
    m.style.cssText='position:fixed;left:0;bottom:0;width:24px;height:24px;margin:0;padding:0;border:0;border-radius:0;z-index:2147483647;pointer-events:none;display:none;grid-template-columns:12px 12px;grid-template-rows:12px 12px;grid-auto-flow:row';
    [[SN_MARK_A],[SN_MARK_B],[SN_MARK_B],[SN_MARK_A]].forEach(function(c){
      var q=document.createElement('div');q.style.cssText='width:12px;height:12px;margin:0;padding:0;border:0;background:'+c[0];
      m.appendChild(q);
    });
    document.body.appendChild(m);
  }
  return m;
}
function snMarkShow(on){try{snMarkEl().style.display=on?'grid':'none'}catch(e){}}
function snMarkDrop(){try{var m=document.getElementById('sn-room-mark');if(m)m.remove()}catch(e){}}
/* draw the captured frames into a canvas and look for the room's marker */
function snMarkInCapture(ds){
  return new Promise(function(res){
    var v=document.createElement('video'),c=document.createElement('canvas'),ctx=null,done=false,ticks=0,timer=null;
    v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
    v.style.cssText='position:fixed;left:-20px;top:-20px;width:2px;height:2px;opacity:0;pointer-events:none';
    function fin(ok){
      if(done)return;done=true;
      try{if(timer)clearTimeout(timer)}catch(e){}
      try{v.pause()}catch(e){}
      try{v.srcObject=null}catch(e){}
      try{v.remove()}catch(e){}
      res(!!ok);
    }
    function look(){
      if(done)return;
      ticks++;
      var ok=false;
      try{
        var w=v.videoWidth,h=v.videoHeight;
        if(w>0&&h>0){
          if(c.width!==w||c.height!==h){c.width=w;c.height=h;ctx=null}
          if(!ctx)ctx=c.getContext('2d',{willReadFrequently:true});
          ctx.drawImage(v,0,0,w,h);
          var d=ctx.getImageData(0,0,w,h).data,ga=0,gb=0,ax=0,ay=0,bx=0,by=0,minx=1e9,miny=1e9,maxx=-1,maxy=-1;
          for(var i=0;i<d.length;i+=4){
            var r=d[i],g=d[i+1],b=d[i+2];
            if(r<60&&g>200&&b<60){ga++;var q=i>>2,x=q%w,y=(q-x)/w;ax+=x;ay+=y;
              if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y}
            else if(r<60&&g<60&&b>200){gb++;var q2=i>>2,x2=q2%w,y2=(q2-x2)/w;bx+=x2;by+=y2;
              if(x2<minx)minx=x2;if(x2>maxx)maxx=x2;if(y2<miny)miny=y2;if(y2>maxy)maxy=y2}
          }
          if(ga>=15&&gb>=15){
            var dx=Math.abs(ax/ga-bx/gb),dy=Math.abs(ay/ga-by/gb);
            var bw=maxx-minx+1,bh=maxy-miny+1;
            if(dx<=80&&dy<=80&&bw<=140&&bh<=140)ok=true;
          }
        }
      }catch(e){ok=false}
      if(ok)return fin(true);
      if(ticks>=14)return fin(false);
      setTimeout(look,150);
    }
    try{v.srcObject=ds;document.body.appendChild(v);var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){return fin(false)}
    timer=setTimeout(function(){fin(false)},3000);
    setTimeout(look,200);
  });
}
/* runs the moment the picker returns, before anything is published */
function snShareGuard(ds){
  var surf='unknown';
  try{var vt=ds.getVideoTracks()[0];var st=vt&&vt.getSettings?vt.getSettings():{};surf=(st&&st.displaySurface)||'unknown'}catch(e){}
  try{window.__snShareSurface=surf}catch(e){}
  if(surf!=='browser'&&surf!=='window'){
    snFailReason='surface';try{window.__snShareMark='surface:'+surf}catch(e){}
    return Promise.resolve('confirm');
  }
  snMarkShow(true);
  return snMarkInCapture(ds).then(function(ok){
    snMarkShow(false);
    try{window.__snShareMark=ok?'ok':'nomark'}catch(e){}
    if(ok){snFullShare(false);snWarnOff();snNotesLock(false);return 'direct'}
    snFailReason='nomark';return 'confirm';
  },function(){
    snMarkShow(false);snFailReason='nomark';try{window.__snShareMark='nomark'}catch(e){}
    return 'confirm';
  });
}
/* whole screen or an unknown surface: close and lock the notes, say so once, and wait for her tap */
function snConfirmShare(ds,onOk){
  snNotesClose();snNotesLock(true);snFullShare(true);snWarnOff();snMarkShow(false);
  var old2=document.getElementById('sn-share-confirm');if(old2)old2.remove();
  var w=H('div','');w.id='sn-share-confirm';w.dir='rtl';
  w.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:2147482975;background:#7f1d1d;color:#fff;border:2px solid #ef4444;border-radius:14px;padding:12px;font:700 14px/1.8 system-ui,sans-serif;box-shadow:0 14px 34px rgba(0,0,0,.5)';
  var t=H('div','',AR?(snFailReason==='nomark'
      ?'اللي اخترتيه مش نافذة سند نفسها، فمش قادرة أتأكد إن الملاحظات مش هتظهر. الملاحظات اتقفلت ومش هتفتح طول ما بتشاركي.'
      :'الملاحظات اتقفلت ومش هتفتح طول ما بتشاركي، وأي حاجة تانية على شاشتك هتبان للطالب.')
    :(snFailReason==='nomark'
      ?'What you picked is not the Sanad window itself, so I cannot be sure the notes are hidden. Notes are closed and will not open while you share.'
      :'Notes are closed and will not open while you share; anything else on your screen will be seen by the student.'));
  w.appendChild(t);
  var row=H('div','');row.style.cssText='display:flex;gap:8px;margin-top:10px';
  var go=H('button','',AR?'\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629':'Share anyway');go.type='button';
  go.style.cssText='flex:1;background:#16a34a;color:#fff;border:0;border-radius:11px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer';
  go.onclick=function(){try{w.remove()}catch(e){};try{onOk()}catch(e){}};
  var no=H('button','',AR?'\u0625\u0644\u063A\u0627\u0621':'Cancel');no.type='button';
  no.style.cssText='background:#111827;color:#fff;border:1px solid #374151;border-radius:11px;padding:12px 16px;font:800 15px system-ui,sans-serif;cursor:pointer';
  no.onclick=function(){try{w.remove()}catch(e){};try{ds.getTracks().forEach(function(t){t.stop()})}catch(e){};snNotesLock(false);snFullShare(false);snWarnOff()};
  row.appendChild(go);row.appendChild(no);w.appendChild(row);
  document.body.appendChild(w);
}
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
/* two media paths, one room and one link. The direct path is free and has no monthly
   limit, so it carries an ordinary small class. The relay is only started when a direct
   connection does not come up within P2P_GRACE, or when the room outgrows P2P_MAX. */
var P2P_MAX=6;        /* students the direct path carries before the room spreads out */
var P2P_GRACE=5000;   /* ms a direct connection gets before we stop waiting for it */
var MAX_STUDENTS=300; /* sanity guard only: the room has no class-size limit of its own */
/* the spread: she sends her one stream to a few students, and each of them passes the
   same stream on to a few more. It costs nothing, it is not metered, and it does not run
   out, so a teacher can open lesson after lesson all day. */
var TREE_ROOT_FAN=3;     /* students the teacher sends her stream to directly */
var TREE_FAN=4;          /* students each relaying student passes the stream on to */
var TREE_DEPTH=5;        /* how many hops deep the spread may go */
var TREE_VIDEO=350000;   /* per-link video cap on the spread, bits per second */
var TREE_AUDIO=48000;    /* per-link audio cap on the spread */
var TREE_TRIES=2;        /* re-connections tried before a student goes to the relay */
var AG_TEACHER_UID=1001;
var BASE_URL=(function(){var p=location.pathname.replace(/[^\/]*$/,'');return location.origin+p})();
var iceExtra=[],icePolicy=null;
function iceStored(){try{var e=JSON.parse(localStorage.getItem('sn.room.ice')||'null');return (e&&!e.length)?e:null}catch(e){return null}}
function iceServers(){
  var s=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
  if(iceExtra.length)s=s.concat(iceExtra);
  var extra=iceStored();if(extra&&extra.length)s=s.concat(extra);
  return s;
}
/* relay servers come from turn.json next to the app, so they reach every teacher
   without any setting on her device. Missing or broken file = direct connection only. */
function loadIce(){
  return fetch('turn.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(cfg){
    if(!cfg)return;
    if(cfg.transportPolicy)icePolicy=cfg.transportPolicy;
    if(cfg.iceServers&&cfg.iceServers.length){iceExtra=cfg.iceServers;return}
    if(cfg.url)return fetch(cfg.url,{cache:'no-store'}).then(function(r){return r.json()}).then(function(a){if(a&&a.length)iceExtra=a}).catch(function(){});
  }).catch(function(){});
}
/* transportPolicy:'relay' is the escape hatch for a network where direct connections are
   blocked; normally unset, so the browser uses the free direct path */
function peerOpts(){
  var st=iceStored(),pol=icePolicy||(st&&st.transportPolicy)||null;
  var cfg={iceServers:iceServers(), sdpSemantics:'unified-plan', bundlePolicy:'max-bundle'};
  if(pol==='relay')cfg.iceTransportPolicy='relay';
  return {debug:0, config:cfg};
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
function paintReady(){paintDock();if(setupEl)closeSetup()}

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
  if(!st){st=room.students[id]={id:id,name:name||X.student,call:null,stream:null,conn:null,hand:false,muted:false,path:'p2p',speak:false};paintPanel()}
  else if(name)st.name=name;
  return st;
}
/* which media path this student gets: direct while the class is small, relay when it is not.
   The count is the students already carried on the direct path, not the number of records:
   a student's media call can register before its data link does, and counting that would
   move the room to the relay one student early. */
function p2pCount(exceptId){
  var n=0;
  if(!room)return 0;
  Object.keys(room.students).forEach(function(k){
    var s=room.students[k];
    if(k!==exceptId&&s&&s.path==='p2p')n++;
  });
  return n;
}
function pickPath(exceptId){
  if(room&&room.big)return 'tree';
  return p2pCount(exceptId)>=P2P_MAX?'tree':'p2p';
}
function onDataConn(conn){
  if(!room)return;
  var nm=(conn.metadata&&conn.metadata.name)||X.student;
  var existing=Object.keys(room.students).length;
  if(existing>=MAX_STUDENTS){try{conn.close()}catch(e){};toast(X.full);return}
  var st=ensureStudent(conn.peer,nm);
  if(!st)return;
  st.conn=conn;
  st.path=pickPath(conn.peer);
  if(st.path==='tree'&&!room.big)goTree();
  conn.on('data',function(d){handleMsg(conn.peer,d)});
  conn.on('close',function(){if(st)st.conn=null;paintPanel()});
  conn.on('error',function(){});
  /* the student starts no media until it hears this, so both sides pick the same path */
  var tell=function(){
    if(!room||!st||!st.conn||!st.conn.open)return;
    if(st.path==='tree'){treeJoin(st);return}
    sendTo(st.id,{t:'route',path:st.path,role:st.path==='agora'?'audience':'full',cap:MAX_STUDENTS});
  };
  tell();
  try{conn.on('open',tell)}catch(e){}
  [250,700,1500].forEach(function(ms){setTimeout(tell,ms)});
  paintPanelSoon();paintDock();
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
  if(d.t==='uid'){
    uidToPeer[d.uid]=id;
    var pen=agPending[d.uid];
    if(pen&&pen.track){
      var slot2=agCell(id);
      if(slot2){try{slot2.innerHTML='';pen.track.play(slot2)}catch(e){}}
      if(st){st.agoraVideo=true;try{if(st.call){st.call.close();st.call=null}}catch(e){}}
      delete agPending[d.uid];
    }
    return;
  }
  if(d.t==='hello'){
    sendTo(id,{t:'route',path:st.path,role:st.path==='agora'?'audience':'full',cap:MAX_STUDENTS});
    return;
  }
  if(d.t==='p2p-fail'){treeRetry(id);return}
  if(d.t==='tree-fail'){treeRetry(id);return}
  if(d.t==='tree-ok'){st.treeOk=true;clearTimeout(st.treeTimer);paintPanelSoon();return}
  if(d.t==='speak-ack'){st.speak=!!d.on;paintPanel();return}
  if(d.t==='hand'){st.hand=!!d.up;paintPanel();toast((st.name||X.student)+' '+(st.hand?('✋ '+X.handUp):'—'));return}
  if(d.t==='react'){toast((st.name||X.student)+' '+d.e);return}
  if(d.t==='chat'){addChat(st.name||X.student,d.text,false);return}
}
function onIncoming(call){
  if(!room)return;
  var ids=Object.keys(room.students);
  if(ids.length>MAX_STUDENTS){try{call.close()}catch(e){};toast(X.full);return}
  var name=(call.metadata&&call.metadata.name)||X.student;
  var st=ensureStudent(call.peer,name);if(!st)return;
  /* a student on the relay must not also pull a direct stream from her phone */
  if(st.path==='agora'||st.path==='tree'||room.big||(!st.conn&&pickPath(call.peer)!=='p2p')){
    try{call.answer()}catch(e){}
    setTimeout(function(){try{call.close()}catch(e){}},600);
    return;
  }
  var send=room.screen&&room.disp?screenStream():room.stream;
  call.answer(send);
  st.call=call;
  st.path='p2p';
  call.on('stream',function(s){
    var s2=room&&room.students[call.peer];if(!s2)return;
    s2.stream=s;
    paintDock();syncKids();joinAlert(s2.name||name);paintPanel();
  });
  call.on('close',function(){
    var s2=room&&room.students[call.peer];
    if(!s2)return;
    s2.call=null;
    if(s2.conn&&s2.conn.open){paintDock();syncKids();paintPanel();return}
    dropStudent(call.peer,true);
  });
  call.on('error',function(){
    var s2=room&&room.students[call.peer];
    if(s2&&s2.conn&&s2.conn.open){relayStudent(call.peer);return}
    dropStudent(call.peer,true);
  });
  setTimeout(function(){
    try{
      var pc=call.peerConnection;if(!pc||!pc.getSenders)return;
      pc.getSenders().forEach(function(sn){
        if(!sn.track)return;
        try{
          var pr=sn.getParameters();
          pr.encodings=pr.encodings&&pr.encodings.length?pr.encodings:[{}];
          pr.encodings[0].maxBitrate=sn.track.kind==='video'?600000:64000;
          sn.setParameters(pr);
        }catch(e){}
      });
    }catch(e){}
  },400);
  watchP2P(call,st);
  paintDock();
}
/* the direct path gets P2P_GRACE to come up; if it does not, that student moves to the relay */
function watchP2P(call,st){
  var pc=call.peerConnection;if(!pc||!st)return;
  var t0=Date.now(),strikes=0;
  var iv=setInterval(function(){
    if(!room||!st||st.call!==call){clearInterval(iv);return}
    var s=pc.iceConnectionState;
    if(s==='connected'||s==='completed'){st.p2pOk=true;clearInterval(iv);return}
    if(s==='failed'){clearInterval(iv);relayStudent(st.id);return}
    if(s==='disconnected'){if(++strikes>=5){clearInterval(iv);relayStudent(st.id)};return}
    if(Date.now()-t0>P2P_GRACE){clearInterval(iv);relayStudent(st.id)}
  },400);
}
/* ---- the spread (free, unmetered, any class size) ----
   One stream, passed student to student. The teacher's own upload only carries her
   first few students; from there each student that receives the stream passes the very
   same stream on. Nothing is re-encoded, so a hop costs the sender exactly one copy.
   A link that will not come up is repaired by moving that student under another parent;
   a student who still cannot get in after TREE_TRIES goes to the relay, exactly as before. */
function treeKids(id){
  var n=0;
  if(!room)return 0;
  Object.keys(room.students).forEach(function(k){
    var s=room.students[k];
    if(s&&s.parent===id)n++;
  });
  return n;
}
function treePick(exceptId){
  if(!room)return null;
  var best=null;
  if(treeKids('teacher')<TREE_ROOT_FAN)best={parent:'teacher',depth:1,n:treeKids('teacher')};
  Object.keys(room.students).forEach(function(k){
    if(k===exceptId)return;
    var s=room.students[k];
    if(!s||!s.parent||s.path!=='tree'||!s.treeOk)return;
    var d=s.depth||1;
    if(d>=TREE_DEPTH)return;
    var n=treeKids(k);
    if(n>=TREE_FAN)return;
    if(!best||d<best.depth||(d===best.depth&&n<best.n))best={parent:k,depth:d+1,n:n};
  });
  return best;
}
/* put one student into the spread and tell it who is sending to it */
function treeJoin(st){
  if(!room||!st||st.path!=='tree')return;
  if(!st.parent){
    var p=treePick(st.id);
    if(!p){treeToRelay(st.id);return}
    st.parent=p.parent;st.depth=p.depth;
  }
  if(st.conn&&st.conn.open)sendTo(st.id,{t:'tree',parent:st.parent,depth:st.depth,root:st.parent==='teacher'});
  if(!st.linkSent){
    st.linkSent=true;
    if(st.parent==='teacher')treeCall(st.id);
    else if(st.conn&&st.conn.open)sendTo(st.parent,{t:'child',id:st.id});
  }
  if(!st.treeTimer)st.treeTimer=setTimeout(function(){
    if(!room||!st||st.treeOk)return;
    treeRetry(st.id);
  },25000);
  paintPanelSoon();
}
/* the teacher's own link to one of her first students */
function treeCall(id){
  if(!room)return;
  var st=room.students[id];
  if(!st||st.parent!=='teacher'||st.call)return;
  var send=room.screen&&room.disp?screenStream():room.stream;
  var c=null;
  try{c=room.peer.call(id,send,{metadata:{relay:1,name:st.name}})}catch(e){}
  if(!c)return;
  st.call=c;
  c.on('close',function(){
    if(!room||!st||st.call!==c)return;
    st.call=null;st.treeOk=false;
    if(st.conn&&st.conn.open)treeRetry(id);
    else dropStudent(id,true);
  });
  c.on('error',function(){if(room&&st&&st.call===c)treeRetry(id)});
  capSender(c,TREE_VIDEO,TREE_AUDIO);
  watchTree(c,st);
}
function capSender(call,video,audio){
  setTimeout(function(){
    try{
      var pc=call&&call.peerConnection;if(!pc||!pc.getSenders)return;
      pc.getSenders().forEach(function(sn){
        if(!sn.track)return;
        try{
          var pr=sn.getParameters();
          pr.encodings=pr.encodings&&pr.encodings.length?pr.encodings:[{}];
          pr.encodings[0].maxBitrate=sn.track.kind==='video'?video:audio;
          sn.setParameters(pr);
        }catch(e){}
      });
    }catch(e){}
  },400);
}
/* a spread link is only trusted once ICE is actually connected */
function watchTree(call,st){
  var pc=call&&call.peerConnection;if(!pc||!st)return;
  var t0=Date.now(),strikes=0;
  var iv=setInterval(function(){
    if(!room||!st||st.call!==call){clearInterval(iv);return}
    var s=pc.iceConnectionState;
    if(s==='connected'||s==='completed'){clearInterval(iv);return}
    if(s==='failed'){clearInterval(iv);treeRetry(st.id);return}
    if(s==='disconnected'){if(++strikes>=5){clearInterval(iv);treeRetry(st.id)};return}
    if(Date.now()-t0>12000){clearInterval(iv);treeRetry(st.id)}
  },800);
}
/* move one student under another parent, and only then consider the paid relay */
function treeRetry(id){
  if(!room)return;
  var st=room.students[id];if(!st)return;
  clearTimeout(st.treeTimer);st.treeTimer=null;
  st.tries=(st.tries||0)+1;
  if(st.tries>TREE_TRIES){treeToRelay(id);return}
  var c=st.call;st.call=null;st.treeOk=false;st.linkSent=false;
  if(c)setTimeout(function(){try{c.close()}catch(e){}},500);
  /* its own students must not be left hanging under it */
  var kids=Object.keys(room.students).filter(function(k){return room.students[k].parent===id});
  kids.forEach(function(k){
    var ks=room.students[k];if(!ks)return;
    ks.parent=null;ks.treeOk=false;ks.linkSent=false;ks.tries=(ks.tries||0)+1;
    setTimeout(function(){treeJoin(ks)},400);
  });
  st.parent=null;
  setTimeout(function(){treeJoin(st)},600);
  paintPanel();
}
function treeToRelay(id){
  if(!room)return;
  var st=room.students[id];if(!st||st.path==='agora')return;
  toast(X.relayOne);
  st.path='agora';st.parent=null;st.treeOk=false;
  clearTimeout(st.treeTimer);st.treeTimer=null;
  sendTo(id,{t:'route',path:'agora',role:'audience',mid:1,cap:MAX_STUDENTS});
  var c=st.call;st.call=null;
  setTimeout(function(){try{if(c)c.close()}catch(e){}},700);
  paintDock();syncKids();paintPanel();
  goRelay('fail');
}
/* the room outgrew the direct path: the students already connected stay exactly where
   they are and become the top of the spread */
function goTree(){
  if(!room||room.big)return;
  room.big=true;
  Object.keys(room.students).forEach(function(id){
    var st=room.students[id];
    if(!st||st.path!=='p2p')return;
    st.path='tree';
    if(!st.parent){st.parent='teacher';st.depth=1}
    st.treeOk=!!st.call;
  });
  paintDock();syncKids();paintPanel();
}

/* move one student to the relay without dropping them out of the room */
function relayStudent(id){
  if(!room)return;
  var st=room.students[id];if(!st||st.path==='agora')return;
  st.path='agora';st.p2pOk=false;
  sendTo(id,{t:'route',path:'agora',role:'audience',mid:1,cap:MAX_STUDENTS});
  var c=st.call;st.call=null;
  setTimeout(function(){try{if(c)c.close()}catch(e){}},700);
  st.stream=null;
  paintDock();syncKids();paintPanel();
  goRelay('fail');
}
/* the room outgrew the direct path, or a student could not connect directly */
function goRelay(why){
  if(!room)return;
  if(why==='cap'){
    goTree();
  }
  agoraEnsure().then(function(ok){
    if(ok||!room)return;
    /* the relay is unreachable: put them back on the direct path and let them try again */
    Object.keys(room.students).forEach(function(id){
      var st=room.students[id];if(!st||st.path!=='agora')return;
      st.path='p2p';st.stream=null;
      sendTo(id,{t:'route',path:'p2p',retry:1});
    });
    paintPanel();
  });
}
function dropStudent(id,announce){
  if(!room||!room.students[id])return;
  var nm=room.students[id].name;
  Object.keys(room.students).forEach(function(k){
    var ks=room.students[k];
    if(ks&&ks.parent===id){ks.parent=null;ks.treeOk=false;ks.linkSent=false;setTimeout(function(){treeJoin(ks)},400)}
  });
  try{if(room.students[id].conn)room.students[id].conn.close()}catch(e){}
  delete room.students[id];
  if(announce)toast(nm+' '+X.left);
  paintDock();syncKids();
}
function screenStream(){return room&&room.disp?room.disp:null}

/* ---- full-screen room stage ---- */
var stageMin=false;
function narrowStage(){return window.innerWidth<700}
function layoutStage(){
  if(!dock||stageMin)return;
  var main=$('.sn-room-main',dock),kids=$('.sn-room-kids',dock),head=$('.sn-room-head',dock),foot=$('.sn-room-foot',dock);
  var n=narrowStage();
  if(main)main.style.cssText=n
    ? 'flex:1;display:flex;flex-direction:column;gap:8px;padding:8px;min-height:0;overflow:hidden'
    : 'flex:1;display:flex;gap:10px;padding:10px;min-height:0';
  if(kids)kids.style.cssText=n
    ? 'display:flex;flex-direction:row;gap:8px;width:auto;height:26%;max-height:170px;overflow-x:auto;overflow-y:hidden'
    : 'display:flex;flex-direction:column;gap:8px;width:210px;overflow:auto';
  if(head)head.style.cssText=n
    ? 'display:flex;align-items:center;gap:5px;padding:6px 8px;background:#0f172a;border-bottom:1px solid #1e293b;flex-wrap:nowrap;overflow:hidden'
    : 'display:flex;align-items:center;gap:8px;padding:9px 12px;background:#0f172a;border-bottom:1px solid #1e293b;flex-wrap:wrap';
  var cnt=$('.sn-room-count',dock),ttl=$('.sn-room-line',dock),tmr=$('.sn-room-timer',dock);
  if(cnt)cnt.style.display=n?'none':'';
  if(ttl){ttl.style.fontSize=n?'13px':'15px';ttl.style.overflow='hidden';ttl.style.textOverflow='ellipsis';ttl.style.maxWidth=n?'42vw':'none'}
  if(tmr){tmr.style.fontSize=n?'12px':'14px'}
  if(head)[].slice.call(head.querySelectorAll('button')).forEach(function(b){b.style.minHeight=n?'34px':'38px';b.style.minWidth=n?'34px':'38px';b.style.padding=n?'6px 8px':'7px 10px'});
  if(foot)foot.style.cssText=n
    ? 'display:flex;gap:6px;justify-content:center;padding:8px 8px calc(8px + env(safe-area-inset-bottom));background:#0f172a;border-top:1px solid #1e293b;flex-wrap:nowrap'
    : 'display:flex;gap:8px;justify-content:center;padding:10px 12px calc(12px + env(safe-area-inset-bottom));background:#0f172a;border-top:1px solid #1e293b;flex-wrap:wrap';
  if(foot)[].slice.call(foot.querySelectorAll('button')).forEach(function(b){
    b.style.padding=n?'9px 11px':'11px 15px';b.style.minHeight=n?'42px':'46px';b.style.fontSize=n?'14px':'16px';
    if(n)b.style.flex='0 0 auto';
  });
  var pv=$('.sn-room-prev',dock);
  if(pv)pv.style.cssText=n
    ? 'width:100%;height:100%;object-fit:cover;background:#000;transform:scaleX(-1)'
    : 'width:100%;height:100%;object-fit:contain;background:#000;transform:scaleX(-1)';
  syncKids();
}
window.addEventListener('resize',function(){try{layoutStage()}catch(e){}});

function showDock(){
  snLessonFlag(true);
  if(dock)return;
  var d=H('div','sn-room-stage');d.dir=AR?'rtl':'ltr';
  d.style.cssText='position:fixed;inset:0;z-index:2147482900;background:#0b1220;color:#fff;display:flex;flex-direction:column;font:15px system-ui,sans-serif';
  var head=H('div','sn-room-head');head.style.cssText='display:flex;align-items:center;gap:8px;padding:9px 12px;background:#0f172a;border-bottom:1px solid #1e293b;flex-wrap:wrap';
  var title=H('div','sn-room-line','\u{1F534} '+X.ttl);title.style.cssText='font-weight:800;font-size:15px;white-space:nowrap';
  var codeEl=H('span','sn-room-code',room?(' \u00B7 '+room.code):'');codeEl.style.cssText='font-weight:600;font-size:11px;opacity:.7;letter-spacing:1px';
  title.appendChild(codeEl);
  var count=H('div','sn-room-count',X.n0);count.style.cssText='font-size:13px;opacity:.85;white-space:nowrap';
  var timer=H('div','sn-room-timer','');timer.style.cssText='font-weight:800;font-size:14px;color:#fde68a;white-space:nowrap;margin-inline-start:auto';
  head.appendChild(title);head.appendChild(count);head.appendChild(timer);
  function hb(txt,label,fn,danger){
    var b=H('button','sn-room-b',txt);b.type='button';b.title=label;b.setAttribute('aria-label',label);
    b.style.cssText='background:'+(danger?'#b91c1c':'#1e293b')+';color:#fff;border:1px solid '+(danger?'#ef4444':'#334155')+';border-radius:10px;padding:7px 10px;font-size:15px;cursor:pointer;min-height:38px;min-width:38px';
    b.onclick=fn;head.appendChild(b);return b;
  }
  hb('\u{1F465}',X.panel,function(){togglePanel('students')});
  hb('\u{1F4AC}',X.chat,function(){togglePanel('chat')});
  hb('\u{1F4CE}',X.share2,pickFile);
  hb('\u{1F5D5}',AR?'تصغير':'Minimise',collapseStage);
  hb('\u23F9\uFE0F',X.end,endRoom,true);
  var main=H('div','sn-room-main');main.style.cssText='flex:1;display:flex;gap:10px;padding:10px;min-height:0';
  var heroWrap=H('div','');heroWrap.style.cssText='flex:1;position:relative;min-width:0;background:#000;border-radius:16px;overflow:hidden;box-shadow:inset 0 0 0 1px #1e293b';
  var hero=H('video','sn-room-prev');hero.autoplay=true;hero.muted=true;hero.playsInline=true;
  hero.style.cssText='width:100%;height:100%;object-fit:contain;background:#000;transform:scaleX(-1)';
  var heroLabel=H('div','',X.you);heroLabel.style.cssText='position:absolute;bottom:10px;inset-inline-start:10px;background:#000000a6;border-radius:9px;padding:4px 10px;font-size:12px;font-weight:700';
  heroWrap.appendChild(hero);heroWrap.appendChild(heroLabel);
  var kids=H('div','sn-room-kids');kids.style.cssText='display:flex;flex-direction:column;gap:8px;width:210px;overflow:auto';
  main.appendChild(heroWrap);main.appendChild(kids);
  var foot=H('div','sn-room-foot');foot.style.cssText='display:flex;gap:8px;justify-content:center;padding:10px 12px calc(12px + env(safe-area-inset-bottom));background:#0f172a;border-top:1px solid #1e293b;flex-wrap:wrap';
  function fb(txt,label,fn,main2){
    var b=H('button','sn-room-b',txt);b.type='button';b.title=label;b.setAttribute('aria-label',label);
    b.style.cssText='background:'+(main2?'#14553f':'#1e293b')+';color:#fff;border:1px solid '+(main2?'#14553f':'#334155')+';border-radius:14px;padding:11px 15px;font-size:16px;cursor:pointer;min-height:46px;min-width:46px;font-weight:700';
    b.onclick=fn;foot.appendChild(b);return b;
  }
  var micB=fb('\u{1F3A4}',X.mic,function(){toggleMic(micB)});micB.className='sn-room-b sn-b-mic';
  var camB=fb('\u{1F4F7}',X.cam,function(){toggleCam(camB)});camB.className='sn-room-b sn-b-cam';
  var shB=fb('\u{1F5A5}\uFE0F',X.share,function(){toggleShare(shB)});shB.className='sn-room-b sn-b-share';
  var toolsB=fb('\u{1F3AE} '+(AR?'أدوات الحصة':'Lesson tools'),(AR?'أدوات الحصة':'Lesson tools'),openTools,true);
  var notice=H('div','sn-room-notice');notice.style.cssText='display:none;position:absolute;top:64px;left:50%;transform:translateX(-50%);background:#14553f;color:#fff;border-radius:999px;padding:8px 16px;font-weight:800;font-size:14px;z-index:5;box-shadow:0 6px 18px rgba(0,0,0,.35)';
  d.appendChild(head);d.appendChild(main);d.appendChild(foot);d.appendChild(notice);
  document.body.appendChild(dock=d);
  try{document.body.style.overflow='hidden'}catch(e){}
  paintDock();layoutStage();tickTimer();
  if(!window.__snRoomTick){window.__snRoomTick=setInterval(tickTimer,1000)}
  if(!window.__snRoomGuard){window.__snRoomGuard=setInterval(function(){try{sessionStorage.setItem('sw.rl',''+Date.now())}catch(e){}},10000)}
}
function collapseStage(){
  if(!dock)return;stageMin=true;
  var kids=$('.sn-room-kids',dock);if(kids)kids.style.display='none';
  var head=$('.sn-room-head',dock);if(head)head.style.display='none';
  var nt=$('.sn-room-notice',dock);if(nt)nt.style.display='none';
  var main=$('.sn-room-main',dock);if(main)main.style.cssText='display:flex;gap:8px;align-items:center;padding:0;flex:0 0 auto;min-height:0';
  var hero=$('.sn-room-prev',dock);
  if(hero){hero.style.cssText='width:88px;height:56px;object-fit:cover;border-radius:10px;background:#000;flex:0 0 auto';var lb=hero.nextElementSibling;if(lb&&lb.tagName==='DIV')lb.style.display='none'}
  var foot=$('.sn-room-foot',dock);
  if(foot){foot.style.cssText='display:flex;gap:6px;border:0;padding:0;background:transparent;flex-wrap:nowrap;flex:0 0 auto';
    [].slice.call(foot.querySelectorAll('button')).forEach(function(b){b.style.padding='8px';b.style.minWidth='40px';b.style.minHeight='40px';b.style.fontSize='15px';b.style.borderRadius='11px'})}
  dock.style.cssText='position:fixed;left:10px;bottom:10px;right:10px;z-index:2147482900;background:#0f172a;color:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.45);padding:8px;display:flex;gap:8px;align-items:center;flex-wrap:nowrap;overflow:hidden;font:13px system-ui,sans-serif';
  var tm=H('div','sn-collapsed-t','');tm.style.cssText='font:800 13px system-ui,sans-serif;color:#fde68a;white-space:nowrap;flex:0 0 auto';
  dock.insertBefore(tm,dock.firstChild);
  var exp=H('button','sn-room-expand','\u2922');exp.type='button';exp.title=AR?'رجوع للغرفة':'Back to room';
  exp.style.cssText='background:#14553f;color:#fff;border:0;border-radius:11px;padding:9px 12px;font:800 14px system-ui,sans-serif;cursor:pointer;flex:0 0 auto';
  exp.onclick=expandStage;dock.appendChild(exp);
  var endB=H('button','','\u23F9');endB.type='button';endB.title=X.end;
  endB.style.cssText='background:#b91c1c;color:#fff;border:1px solid #ef4444;border-radius:11px;padding:9px 12px;font:800 14px system-ui,sans-serif;cursor:pointer;flex:0 0 auto';
  endB.onclick=function(){endRoom()};dock.appendChild(endB);
  paintDock();tickTimer();
}
function expandStage(){
  if(!dock)return;stageMin=false;
  dock.remove();dock=null;showDock();
}
function openTools(){
  if(!room)return;
  var old=document.getElementById('sn-room-tools');if(old){old.remove();return}
  var w=H('div','');w.id='sn-room-tools';
  w.style.cssText='position:fixed;inset:0;z-index:2147482960;background:rgba(11,18,32,.94);display:flex;flex-direction:column;padding:14px;overflow:auto';
  var bar=H('div','');bar.style.cssText='display:flex;align-items:center;gap:10px;margin-bottom:12px';
  var tt2=H('div','',(AR?'أدوات الحصة':'Lesson tools'));tt2.style.cssText='font:800 18px system-ui,sans-serif;color:#fff;flex:1';
  bar.appendChild(tt2);
  var x=H('button','','\u2715');x.type='button';x.style.cssText='background:#1e293b;color:#fff;border:1px solid #334155;border-radius:10px;padding:8px 12px;font-size:16px;cursor:pointer';
  x.onclick=function(){w.remove()};bar.appendChild(x);w.appendChild(bar);
  var grid=H('div','');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px';
  var tiles=[].slice.call(document.querySelectorAll('.tt-home .tt-tile')).filter(function(t){return !t.classList.contains('sn-xt')});
  tiles.forEach(function(t){
    var b=H('button','',t.textContent.trim());b.type='button';
    b.style.cssText='background:#fffdfa;color:#14553f;border:0;border-radius:14px;padding:16px 10px;font:800 14px system-ui,sans-serif;cursor:pointer;min-height:74px';
    b.onclick=function(){w.remove();openToolAndShare(t)};
    grid.appendChild(b);
  });
  w.appendChild(grid);document.body.appendChild(w);
}
function openToolAndShare(tile){
  var shareP=null;
  if(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia&&!room.screen){
    try{shareP=navigator.mediaDevices.getDisplayMedia(snShareOpts())}catch(e){}
  }
  function openTool(){collapseStage();setTimeout(function(){try{tile.click()}catch(e){}},120)}
  function publish(ds){
    room.disp=ds;room.screen=true;snSharingFlag(true);
    var vt=ds.getVideoTracks()[0];
    if(vt)vt.onended=function(){if(dock)stopShare(null)};
    eachCall(function(pc){var snd=pc.getSenders().filter(function(s){return s.track&&s.track.kind==='video'})[0];if(snd)try{snd.replaceTrack(vt)}catch(e){}});
    agoraShare(true,ds);
    paintDock();
    openTool();
  }
  if(shareP&&shareP.then){
    shareP.then(function(ds){
      snShareGuard(ds).then(function(v){
        if(v==='confirm'){snConfirmShare(ds,function(){publish(ds)});return}
        publish(ds);
      });
    }).catch(function(){openTool()});
  } else {openTool()}
}
var paintPend=null;
function paintPanelSoon(){
  if(paintPend)return;
  paintPend=setTimeout(function(){paintPend=null;try{paintPanel()}catch(e){}},350);
}
function relayCount(){
  if(!room)return 0;
  var n=0;
  Object.keys(room.students).forEach(function(k){
    var st=room.students[k];if(st&&st.path==='agora')n++;
  });
  return n;
}
function paintRelayBar(){
  if(!dock||!room)return;
  var n=relayCount();
  var b=dock.querySelector('.sn-room-relay');
  if(!n){if(b)b.remove();return}
  if(!b){
    b=H('div','sn-room-relay');
    b.style.cssText='position:absolute;top:52px;left:50%;transform:translateX(-50%);background:#f59e0b;color:#1f2937;border-radius:12px;padding:7px 14px;font:800 13px system-ui,sans-serif;z-index:6;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:92vw;text-align:center;line-height:1.6';
    dock.appendChild(b);
  }
  b.textContent=(n===1?X.relayOne:X.relayN.replace('{n}',n));
}
function paintDock(){
  if(!dock||!room)return;
  paintRelayBar();
  var n=Object.keys(room.students).length;
  var c=$('.sn-room-count',dock);if(c)c.textContent=n===0?X.n0:(n===1?X.n1:(n+' '+X.nN));
  var pv=$('.sn-room-prev',dock);
  if(pv){
    if(room.screen&&room.disp){try{pv.srcObject=room.disp;pv.style.transform='none'}catch(e){}}
    else{try{pv.srcObject=room.stream;pv.style.transform='scaleX(-1)'}catch(e){}}
    try{pv.play().catch(function(){})}catch(e){}
  }
  var mb=$('.sn-b-mic',dock);if(mb){mb.textContent=room.muted?'\u{1F507}':'\u{1F3A4}';mb.style.opacity=room.muted?'.5':'1'}
  var cb=$('.sn-b-cam',dock);if(cb){cb.textContent=room.camOff?'\u{1F6AB}':'\u{1F4F7}';cb.style.opacity=room.camOff?'.5':'1'}
  var sb=$('.sn-b-share',dock);if(sb){sb.textContent=room.screen?'\u23F9':'\u{1F5A5}\uFE0F';sb.style.background=room.screen?'#14553f':'#1e293b'}
  syncKids();
}
function syncKids(){
  if(!dock||!room)return;
  var box=$('.sn-room-kids',dock);if(!box)return;
  var ids=Object.keys(room.students);
  [].slice.call(box.querySelectorAll('[data-cell]')).forEach(function(cell){
    if(ids.indexOf(cell.getAttribute('data-cell'))<0)cell.remove();
  });
  ids.forEach(function(id){
    var st=room.students[id];if(!st||!st.stream)return;
    var cell=box.querySelector('[data-cell="'+id+'"]');
    if(!cell){
      cell=H('div','');cell.setAttribute('data-cell',id);
      cell.style.cssText=narrowStage()
        ? 'position:relative;border-radius:14px;overflow:hidden;background:#000;flex:0 0 44%;border:2px solid #1e293b'
        : 'position:relative;border-radius:14px;overflow:hidden;background:#000;min-height:120px;border:2px solid #1e293b';
      var v=H('video','sn-room-kid');v.autoplay=true;v.playsInline=true;v.setAttribute('data-id',id);
      v.style.cssText=narrowStage()
        ? 'width:100%;height:100%;object-fit:cover;display:block'
        : 'width:100%;height:120px;object-fit:cover;display:block';
      var lab=H('div','',st.name||X.student);
      lab.style.cssText='position:absolute;bottom:6px;inset-inline-start:6px;background:#000000a6;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:700';
      cell.appendChild(v);cell.appendChild(lab);box.appendChild(cell);
    }
    var vv=cell.querySelector('video');
    if(vv&&vv.srcObject!==st.stream){vv.srcObject=st.stream;try{vv.play().catch(function(){})}catch(e){}}
    cell.style.borderColor=st.hand?'#f59e0b':'#1e293b';
    var l=cell.querySelector('div');
    if(l)l.textContent=(st.name||X.student)+(st.hand?' \u270B':'')+(st.muted?' \u{1F507}':'');
  });
}
function tickTimer(){
  if(!dock||!room)return;
  var t=$('.sn-room-timer',dock);if(!t)return;
  var el=Math.floor((Date.now()-room.startedAt)/1000);
  var txt=fmt(el);
  if(room.dur){var left=room.dur*60-el;txt=(left>0?'\u23F3 ':'\u23F0 ')+fmt(Math.abs(left));
    if(left<=0&&!room.extShown){room.extShown=true;toast(X.timeup)}}
  else txt='\u267E\uFE0F '+fmt(el);
  if(t.textContent!==txt)t.textContent=txt;
  var t2=$('.sn-collapsed-t',dock);if(t2&&t2.textContent!==txt)t2.textContent=txt;
}
function fmt(s){var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x}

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
  var foot=H('div','sn-room-pfoot');
  w.appendChild(head);w.appendChild(body);w.appendChild(foot);document.body.appendChild(w);panelEl=w;
  paintPanel();
}
function paintPanel(){
  if(!panelEl||!room)return;
  var body=$('.sn-room-pbody',panelEl);if(!body)return;
  body.innerHTML='';
  var footEl=$('.sn-room-pfoot',panelEl);if(footEl&&panelTab!=='chat')footEl.innerHTML='';
  if(panelTab==='chat'){
    chatLog.forEach(function(m){
      var r=H('div','');r.style.cssText='margin-bottom:8px;display:flex;flex-direction:column;align-items:'+(m.mine?'flex-start':'flex-end');
      var b=H('div','',m.text);b.style.cssText='background:'+(m.mine?'#dcfce7':'#eef2f7')+';border-radius:12px;padding:8px 10px;max-width:85%;white-space:pre-wrap';
      var n=H('div','',m.who);n.style.cssText='font-size:11px;color:#6b7280;margin:2px 4px';
      r.appendChild(n);r.appendChild(b);body.appendChild(r);
    });
    if(!chatLog.length)body.appendChild(H('div','',X.noChat)).style.cssText='color:#9ca3af;text-align:center;margin-top:20px';
    var foot=$('.sn-room-pfoot',panelEl);
    if(foot&&!foot.firstChild){
      var row=H('div','sn-chatrow');row.style.cssText='display:flex;gap:6px;padding:8px;border-top:1px solid #e5e7eb;background:#fffdfa';
      var inp=H('input','sn-chatin');inp.placeholder=X.chat;inp.style.cssText='flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:9px;font:15px system-ui,sans-serif';
      var sb=H('button','sn-chatsend',X.send);sb.type='button';sb.style.cssText='border:0;border-radius:10px;background:#14553f;color:#fff;padding:9px 14px;font:800 14px system-ui,sans-serif;cursor:pointer';
      function send(){var t=(inp.value||'').trim();if(!t)return;addChat(X.you2,t,true);broadcast({t:'chat',text:t});inp.value='';}
      sb.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter')send()};
      row.appendChild(inp);row.appendChild(sb);foot.appendChild(row);
    }
    return;
  }
  var ids=Object.keys(room.students);
  if(!ids.length){var e=H('div','',X.noStud);e.style.cssText='color:#9ca3af;text-align:center;margin-top:20px';body.appendChild(e);return}
  var cnt=H('div','',ids.length+(AR?' في الغرفة':' in the room'));
  cnt.style.cssText='font-size:12px;color:#6b7280;margin-bottom:8px';
  body.appendChild(cnt);
  if(room.big){
    var bn=H('div','',X.treeNote);
    bn.style.cssText='font-size:12px;line-height:1.7;color:#14553f;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:8px;margin-bottom:6px';
    body.appendChild(bn);
    var relayers=ids.filter(function(k){return treeKids(k)>0}).length;
    var deepest=0;ids.forEach(function(k){var d=room.students[k].depth||0;if(d>deepest)deepest=d});
    var sum=H('div','',X.treeWho+': '+relayers+' · '+X.treeDeep+': '+deepest);
    sum.style.cssText='font-size:12px;color:#6b7280;margin-bottom:10px';
    body.appendChild(sum);
  }
  var palette=['#14553f','#1d4ed8','#b45309','#7c3aed','#be123c','#0f766e'];
  ids.forEach(function(id,i){
    var st=room.students[id];
    var r=H('div','');r.style.cssText='display:flex;align-items:center;gap:10px;padding:10px;border:1px solid #e5e7eb;border-radius:14px;margin-bottom:8px;background:'+(st.hand?'#fffbeb':'#fff')+';box-shadow:0 1px 2px rgba(0,0,0,.04)';
    var av=H('div','',((st.name||X.student).trim().charAt(0)||'؟'));
    av.style.cssText='width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:17px;flex:0 0 38px;background:'+palette[i%palette.length];
    var mid=H('div','');mid.style.cssText='flex:1;min-width:0';
    var nm=H('div','',(st.name||X.student)+(st.hand?' ✋':''));
    nm.style.cssText='font-weight:800;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:'+(st.hand?'#b45309':'#111827');
    var sub=H('div','',st.hand?X.handUp:(st.muted?X.muted:(st.path==='agora'?X.onRelay:(AR?'متصل':'Connected'))));
    sub.style.cssText='font-size:12px;color:#6b7280;margin-top:2px';
    mid.appendChild(nm);mid.appendChild(sub);
    var mb=H('button','',(st.muted?'\u{1F507} ':'\u{1F3A4} ')+(st.muted?X.unmute:X.mute));mb.type='button';
    mb.style.cssText='border:1px solid '+(st.muted?'#fcd34d':'#cbd5e1')+';background:'+(st.muted?'#fef3c7':'#fff')+';color:#14553f;border-radius:999px;padding:7px 12px;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap';
    mb.onclick=function(){st.muted=!st.muted;sendTo(id,{t:'mute',on:st.muted});paintPanel()};
    r.appendChild(av);r.appendChild(mid);r.appendChild(mb);
    /* on the relay path she hears nobody by default, so give her a one-tap way in */
    if(st.path==='agora'){
      var sp=H('button','',st.speak?X.speakOff:X.speakOn);sp.type='button';
      sp.style.cssText='border:1px solid '+(st.speak?'#86efac':'#cbd5e1')+';background:'+(st.speak?'#dcfce7':'#fff')+';color:#14553f;border-radius:999px;padding:7px 12px;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap';
      sp.onclick=function(){grantSpeak(id)};
      r.appendChild(sp);
    }
    body.appendChild(r);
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

/* ---- controls ---- */
function toggleMic(b){
  if(!room)return;
  room.muted=!room.muted;
  room.stream.getAudioTracks().forEach(function(t){t.enabled=!room.muted});
  try{if(room.agAudio&&room.agAudio.setEnabled)room.agAudio.setEnabled(!room.muted)}catch(e){}
  if(b){b.style.opacity=room.muted?'.45':'1';b.textContent=room.muted?'\u{1F507}':'\u{1F3A4}'}paintDock();
}
function toggleCam(b){
  if(!room)return;
  if(room.screen){toast(X.sharing);return}
  room.camOff=!room.camOff;
  room.stream.getVideoTracks().forEach(function(t){t.enabled=!room.camOff});
  try{if(room.agCam&&room.agCam.setEnabled)room.agCam.setEnabled(!room.camOff)}catch(e){}
  if(b){b.style.opacity=room.camOff?'.45':'1';b.textContent=room.camOff?'\u{1F6AB}':'\u{1F4F7}'}paintDock();
}
function toggleShare(b){
  if(!room)return;
  if(room.screen)return stopShare(b);
  if(!navigator.mediaDevices.getDisplayMedia){toast(X.errMedia);return}
  navigator.mediaDevices.getDisplayMedia(snShareOpts()).then(function(ds){
    function publish(){
      room.disp=ds;room.screen=true;snSharingFlag(true);
      var vt=ds.getVideoTracks()[0];
      if(vt)vt.onended=function(){stopShare(b)};
      eachCall(function(pc){
        var snd=pc.getSenders().filter(function(s){return s.track&&s.track.kind==='video'})[0];
        if(snd)try{snd.replaceTrack(vt)}catch(e){}
      });
      agoraShare(true,ds);
      b.textContent='\u23F9 '+X.stopshare;b.style.background='#14553f';
      paintDock();toast(X.tip);
    }
    snShareGuard(ds).then(function(v){
      if(v==='confirm'){snConfirmShare(ds,publish);return}
      publish();
    });
  }).catch(function(){snSharingFlag(false);toast(X.errMedia)});
}
function stopShare(b){
  if(!room||!room.screen)return;
  room.screen=false;snSharingFlag(false);snFullShare(false);snWarnOff();snMarkShow(false);snNotesLock(false);
  var vt=room.stream.getVideoTracks()[0];
  eachCall(function(pc){
    var snd=pc.getSenders().filter(function(s){return s.track&&s.track.kind==='video'})[0];
    if(snd&&vt)try{snd.replaceTrack(vt)}catch(e){}
  });
  agoraShare(false,null);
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
  try{agoraStop()}catch(e){}
  try{room.peer.destroy()}catch(e){}
  room=null;if(dock){dock.remove();dock=null}if(panelEl){panelEl.remove();panelEl=null}
  uidToPeer={};agPending={};
  try{document.body.style.overflow=''}catch(e){}
  if(window.__snRoomGuard){clearInterval(window.__snRoomGuard);window.__snRoomGuard=null}
  snLessonFlag(false);snSharingFlag(false);snFullShare(false);snWarnOff();snMarkShow(false);snMarkDrop();snNotesLock(false);
  try{var cf=document.getElementById('sn-share-confirm');if(cf)cf.remove()}catch(e){}
  toast(AR?'اتقفلت الغرفة':'Room closed');
}

/* ---- relay media path (Agora) ----
   Only started when a direct connection failed or the room outgrew P2P_MAX, so an
   ordinary small lesson never touches it and never spends a minute of the allowance.
   On this path she publishes once and the students only watch; one student at a time
   can be let in to publish their own camera and mic. */
var AGORA_APP_ID='c3bf8f5376844bc8b575bb82b3eee5ab';
var AGORA_TOKEN_URL=(function(){
  var h=location.hostname;
  if(h==='127.0.0.1'||h==='localhost'||h==='')return '/token';
  return 'https://sanad-agora-token.sanad-j09ttp.workers.dev/token';
})();
var uidToPeer={};var agPending={};
function agoraToken(channel,uid,role){
  return fetch(AGORA_TOKEN_URL+'?channel='+encodeURIComponent(channel)+'&uid='+uid+'&role='+role,{cache:'no-store'})
    .then(function(r){if(!r.ok)throw new Error('token '+r.status);return r.json()});
}
function agCell(peerId){
  if(!dock)return null;
  var cell=$('[data-cell="'+peerId+'"]',dock);
  if(!cell)return null;
  var slot=cell.querySelector('.sn-ag');
  if(!slot){
    slot=H('div','sn-ag');
    slot.style.cssText='position:absolute;inset:0;background:#000';
    var v=cell.querySelector('video');if(v)v.style.display='none';
    cell.appendChild(slot);
  }
  return slot;
}
/* one camera + one mic out, sized for a phone uplink: 640x360 at 15 fps */
function agTracksFor(stream){
  var out={audio:null,video:null};
  try{var at=stream.getAudioTracks()[0];
    if(at)out.audio=window.AgoraRTC.createCustomAudioTrack({mediaStreamTrack:at})}catch(e){}
  try{var vt=stream.getVideoTracks()[0];
    if(vt)out.video=window.AgoraRTC.createCustomVideoTrack({mediaStreamTrack:vt,
      encoderConfig:{width:640,height:360,frameRate:15,bitrateMin:200000,bitrateMax:600000}})}catch(e){}
  return out;
}
/* join the relay and publish her camera and mic once. Idempotent. */
function agoraEnsure(){
  if(!room)return Promise.resolve(false);
  if(room.agReady)return Promise.resolve(true);
  if(room.agP)return room.agP;
  if(!window.AgoraRTC)return Promise.resolve(false);
  var ch='sanad-room-'+room.code;
  var p=agoraToken(ch,AG_TEACHER_UID,'host').then(function(tk){
    if(!room)throw new Error('closed');
    var c=window.AgoraRTC.createClient({mode:'rtc',codec:'vp8'});
    room.ag=c;
    c.on('user-published',function(user,mt){
      c.subscribe(user,mt).then(function(){
        if(!room)return;
        var pid=uidToPeer[user.uid];
        if(mt==='audio'){try{if(user.audioTrack)user.audioTrack.play()}catch(e){};return}
        if(mt==='video'){
          if(!pid){agPending[user.uid]={track:user.videoTrack};return}
          var slot=agCell(pid);
          if(slot&&user.videoTrack){try{slot.innerHTML='';user.videoTrack.play(slot)}catch(e){}}
          var st=room.students[pid];
          if(st){st.agoraVideo=true;paintDock()}
        }
      }).catch(function(){});
    });
    c.on('user-unpublished',function(user,mt){
      var pid=uidToPeer[user.uid],st=room&&room.students[pid];
      if(st&&mt==='video'){st.agoraVideo=false;paintDock()}
    });
    c.on('user-left',function(user){
      var pid=uidToPeer[user.uid],st=room&&room.students[pid];
      if(st){st.agoraVideo=false;st.speak=false;paintPanel()}
    });
    return c.join(AGORA_APP_ID,ch,tk.token,AG_TEACHER_UID);
  }).then(function(){
    if(!room)return false;
    var tr=agTracksFor(room.stream);
    room.agTracks=[tr.audio,tr.video].filter(Boolean);
    room.agCam=tr.video;room.agAudio=tr.audio;
    if(!room.agTracks.length)return null;
    return room.ag.publish(room.agTracks).catch(function(e){window.__snAgErr='pub:'+(e&&e.message||e)});
  }).then(function(){
    if(!room)return false;
    room.agReady=true;room.agP=null;window.__snAgPub='host-ok';
    return true;
  }).catch(function(e){
    window.__snAgErr='join:'+(e&&e.message||e);
    if(room){room.agP=null;room.agReady=false;try{if(room.ag)room.ag.leave()}catch(x){}room.ag=null}
    return false;
  });
  room.agP=p;
  return p;
}
function agoraShare(on,ds){
  var c=room&&room.ag;if(!c||!room.agReady)return;
  if(on){
    var vt=ds&&ds.getVideoTracks()[0];if(!vt)return;
    try{
      var st=window.AgoraRTC.createCustomVideoTrack({mediaStreamTrack:vt});
      room.agScreen=st;
      var cam=room.agCam;
      var go=function(){ c.publish(st).then(function(){window.__snAgPub='screen-ok'}).catch(function(e){window.__snAgErr='screen:'+(e&&e.message||e)}) };
      if(cam){ c.unpublish(cam).then(function(){window.__snAgPub='cam-unpub';go()}).catch(function(e){window.__snAgErr='unpub:'+(e&&e.message||e);go()}) } else { go() }
    }catch(e){window.__snAgErr='mk:'+String(e)}
  }else{
    if(room.agScreen){try{c.unpublish(room.agScreen);room.agScreen.stop();room.agScreen.close()}catch(e){};room.agScreen=null}
    var vt2=room&&room.stream.getVideoTracks()[0];
    if(vt2&&!room.camOff){try{
      var tr=agTracksFor(room.stream);
      room.agCam=tr.video;
      if(tr.video)c.publish(tr.video).catch(function(e){window.__snAgErr='recam:'+(e&&e.message||e)});
    }catch(e){}}
  }
}
/* let one student publish their own camera and mic, and close the previous one */
function grantSpeak(id){
  if(!room)return;
  var target=room.students[id];if(!target)return;
  var on=!target.speak;
  Object.keys(room.students).forEach(function(k){
    var st=room.students[k];
    if(k!==id&&st&&st.speak){st.speak=false;sendTo(k,{t:'speak',on:false})}
  });
  target.speak=on;
  sendTo(id,{t:'speak',on:on});
  if(on)agoraEnsure();
  paintPanel();paintDock();
}
/* diagnostics: which path each student is on and what the direct path actually selected */
window.__snRoom=function(){
  try{
    var out={code:room&&room.code,big:!!(room&&room.big),count:room?Object.keys(room.students).length:0,students:{}};
    Object.keys((room&&room.students)||{}).forEach(function(id){
      var st=room.students[id],o={path:st.path,p2pOk:!!st.p2pOk,speak:!!st.speak,hand:!!st.hand,conn:!!(st.conn&&st.conn.open),
        parent:st.parent||null,depth:st.depth||0,treeOk:!!st.treeOk,kids:treeKids(id),tries:st.tries||0};
      var pc=st.call&&st.call.peerConnection;
      if(pc){
        o.ice=pc.iceConnectionState;
        try{pc.getStats().then(function(r){
          var cand={},pair=null;
          r.forEach(function(x){if(/candidate$/.test(x.type))cand[x.id]=x;if(x.type==='candidate-pair'&&(x.selected||x.state==='succeeded'))pair=x});
          if(pair){
            var l=cand[pair.localCandidateId]||{},rr=cand[pair.remoteCandidateId]||{};
            window.__snPairs=window.__snPairs||{};
            window.__snPairs[id]={local:l.candidateType||'?',remote:rr.candidateType||'?',protocol:l.protocol||'?',relay:(l.candidateType==='relay'||rr.candidateType==='relay')};
          }
        }).catch(function(){})}catch(e){}
      }
      out.students[id]=o;
    });
    out.pairs=window.__snPairs||{};
    return out;
  }catch(e){return {err:String(e)}}
};
window.__snAg=function(){
  try{
    return {ag:!!(room&&room.ag),ready:!!(room&&room.agReady),pub:(room&&room.agTracks?room.agTracks.length:0),screen:!!(room&&room.agScreen),
      big:!!(room&&room.big),students:room?Object.keys(room.students):[],
      paths:room?Object.keys(room.students).map(function(k){return k+':'+room.students[k].path+':'+(room.students[k].p2pOk?'ok':'-')}):[],
      uids:uidToPeer,pending:Object.keys(agPending),
      remote:room&&room.ag&&room.ag.remoteUsers?room.ag.remoteUsers.map(function(u){return {uid:u.uid,hasVideo:!!u.hasVideo,hasAudio:!!u.hasAudio}}):[]};
  }catch(e){return {err:String(e)}}
};
function agoraStop(){
  if(!room)return;
  try{if(room.ag){room.ag.leave()}}catch(e){}
  try{if(room.agTracks)room.agTracks.forEach(function(t){try{t.stop();t.close()}catch(e){}})}catch(e){}
  try{if(room.agScreen){room.agScreen.stop();room.agScreen.close()}}catch(e){}
  room.ag=null;room.agTracks=null;room.agScreen=null;room.agCam=null;room.agAudio=null;
  room.agReady=false;room.agP=null;
  uidToPeer={};agPending={};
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
