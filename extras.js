(function(){
'use strict';
var AR=(function(){try{return JSON.parse(localStorage.getItem('tt.lang.v1'))!=='en'}catch(e){return true}})();
var X=AR?{lists:'قوائم الطلاب',cards:'بطاقات الوجهين',notes:'ملاحظاتي',lockT:'الأداة للمشتركين',lockB:'الأداة دي ضمن أدوات سند للمشتركين. اشتركي مرة واحدة وتفتح كل الأدوات على جهازك.',lockGo:'الاشتراك في سند',lockNo:'إغلاق',back:'▶ كل الأدوات',close:'إغلاق',
 share:'في الزوم شاركي نافذة سند الأساسية بس. متشاركيش نافذة الملاحظات، ومتشاركيش الشاشة كلها.',nm:'اسم القائمة (مثال: الصف الثالث)',names:'اكتب الأسماء، كل اسم في سطر',save:'💾 احفظ القائمة',del:'حذف',load:'فتح',saved:'قوائمي المحفوظة',none:'لم تحفظ قوائم بعد.',
 toWheel:'🎡 أرسلها للعجلة',split:'👥 وزّع على فرق',teams:'عدد الفرق',track:'✅ متابعة المشاركة',team:'الفريق',copy:'📋 نسخ',copied:'✅ تم النسخ',saved2:'✅ تم الحفظ',reset0:'تصفير المشاركات',need:'اكتب الأسماء أولًا',
 deck:'اسم المجموعة (مثال: حروف الهجاء)',cardsH:'اكتب كل بطاقة في سطر: الوجه الأمامي | الوجه الخلفي',flip:'اضغط على البطاقة لقلبها',prev:'▶ السابقة',next:'التالية ◀',shuf:'🔀 خلط',edit:'✏️ تعديل',study:'عرض',of:'من',empty:'أضف بطاقة أولًا (سطر: أمامي | خلفي)',
 nph:'اكتب ملاحظاتك هنا. تُحفظ تلقائيًا على جهازك.',vis:'👁️ ظاهرة على الشاشة',hide:'🙈 إخفاء الملاحظات',pop:'🪟 نافذة لوحدها',popok:'اتفتحت في نافذة لوحدها',popblock:'النافذة الجديدة اتقفلت. افتحيها من جديد ووافقي على النوافذ المنبثقة.',honest:'لو شاركتِ نافذة التطبيق بس في زوم، النافذة اللي لوحدها مش هتظهر للطلاب. لو شاركتِ الشاشة كلها، أي حاجة على الشاشة بتظهر — ساعتها اضغطي «إخفاء الملاحظات» فورًا.',
 newc:'🔄 حصة جديدة',newdone:'تم تجهيز حصة جديدة',min1:'باقي دقيقة واحدة',up:'انتهى الوقت',ok:'تمام',s:'ثانية'}
 :{lists:'Student lists',cards:'Flashcards',notes:'My notes',lockT:'Subscribers only',lockB:'This tool is part of Sanad for subscribers. Subscribe once and every tool unlocks on your device.',lockGo:'Subscribe to Sanad',lockNo:'Close',back:'◀ All tools',close:'Close',share:'In Zoom, share only the main Sanad window. Never share the notes window and never share your whole screen.',nm:'List name',names:'Type names, one per line',save:'💾 Save list',del:'Delete',load:'Open',saved:'Saved lists',none:'No saved lists yet.',toWheel:'🎡 Send to wheel',split:'👥 Split into teams',teams:'Teams',track:'✅ Participation',team:'Team',copy:'📋 Copy',copied:'✅ Copied',saved2:'✅ Saved',reset0:'Reset counts',need:'Type names first',deck:'Deck name',cardsH:'One card per line: front | back',flip:'Tap the card to flip',prev:'◀ Prev',next:'Next ▶',shuf:'🔀 Shuffle',edit:'✏️ Edit',study:'Study',of:'of',empty:'Add a card first (front | back)',nph:'Write your notes here. Saved on this device.',vis:'👁️ Showing on screen',hide:'🙈 Hide notes',pop:'🪟 Own window',popok:'Opened in its own window',popblock:'The new window was blocked. Try again and allow pop-ups.',honest:'If you share only the app window in Zoom, the separate window is not shown to students. If you share the whole screen, everything on screen is visible - tap Hide notes right away.',newc:'🔄 New class',newdone:'New class ready',min1:'One minute left',up:'Time is up',ok:'OK',s:'s'};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function H(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var tt=null;function toast(m){var e=H('div','sn-toast sn-toast2',m);document.body.appendChild(e);clearTimeout(tt);setTimeout(function(){e.remove()},2300)}
function copy(t,cb){function fb(){try{var a=H('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=document.execCommand('copy');a.remove();cb(ok)}catch(e){cb(false)}}if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){cb(true)},fb);else fb()}
function setVal(el,v){var d=Object.getOwnPropertyDescriptor(el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value');d.set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}))}
function lines(s){return String(s||'').split(/\n+/).map(function(x){return x.trim()}).filter(Boolean)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---- full-screen shell for my tools ---- */
var cur=null;
function shell(icon,name,build){
  closeTool();
  var o=H('div','sn-tool');o.setAttribute('role','dialog');o.dir=AR?'rtl':'ltr';
  var bar=H('div','sn-tbar');var bk=H('button','sn-tback',X.back);bk.type='button';bk.onclick=closeTool;
  var nm=H('strong','sn-tname',icon+' '+name);bar.appendChild(bk);bar.appendChild(nm);
  var body=H('div','sn-tbody');o.appendChild(bar);o.appendChild(body);document.body.appendChild(o);cur=o;build(body);
}
function closeTool(){if(cur){cur.remove();cur=null}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur)closeTool()});

/* ---- 1) student lists ---- */
function openLists(){shell('\u{1F465}',X.lists,function(b){
  var L=ld('sn.lists.v1',{}),ta=H('textarea','sn-ta'),nm=H('input','sn-in');ta.rows=7;ta.placeholder=X.names;nm.placeholder=X.nm;ta.setAttribute('aria-label',X.names);
  var row=H('div','sn-row');
  var sv_=H('button','sn-b sn-main',X.save);sv_.type='button';
  var w=H('button','sn-b',X.toWheel);w.type='button';
  var sp=H('button','sn-b',X.split);sp.type='button';
  var tr=H('button','sn-b',X.track);tr.type='button';
  row.appendChild(sv_);row.appendChild(w);row.appendChild(sp);row.appendChild(tr);
  var out=H('div','sn-out');var sl=H('div','sn-saved');
  function drawSaved(){sl.innerHTML='';var ks=Object.keys(L);var h=H('h4','',X.saved);sl.appendChild(h);if(!ks.length){sl.appendChild(H('p','sn-hint',X.none));return}
    ks.forEach(function(k){var r=H('div','sn-li');var t=H('span','sn-lt',k+'  ('+L[k].length+')');var o=H('button','sn-b',X.load);o.type='button';o.onclick=function(){ta.value=L[k].join('\n');nm.value=k;out.innerHTML=''};var d=H('button','sn-b sn-danger',X.del);d.type='button';d.onclick=function(){delete L[k];sv('sn.lists.v1',L);drawSaved()};r.appendChild(t);r.appendChild(o);r.appendChild(d);sl.appendChild(r)})}
  function names(){var n=lines(ta.value);if(!n.length){toast(X.need)}return n}
  sv_.onclick=function(){var n=names();if(!n.length)return;var k=nm.value.trim()||('قائمة '+(Object.keys(L).length+1));L[k]=n;sv('sn.lists.v1',L);nm.value=k;drawSaved();toast(X.saved2)};
  w.onclick=function(){var n=names();if(!n.length)return;closeTool();var tiles=$$('.tt-home .tt-tile');var t=tiles[2];if(t)t.click();setTimeout(function(){var a=$('.tt-full:not([hidden]) .tt-wheel-side textarea');if(a)setVal(a,n.join('\n'))},350)};
  sp.onclick=function(){var n=names();if(!n.length)return;out.innerHTML='';var c=H('div','sn-row');c.appendChild(H('span','sn-lab',X.teams));var cnt=2;var btns=[];
    [2,3,4,5].forEach(function(k){var x=H('button','sn-b'+(k===2?' sn-on':''),String(k));x.type='button';x.onclick=function(){cnt=k;btns.forEach(function(y){y.classList.remove('sn-on')});x.classList.add('sn-on');draw()};btns.push(x);c.appendChild(x)});
    var rs=H('button','sn-b','\u{1F500}');rs.type='button';rs.onclick=function(){draw()};c.appendChild(rs);
    var cp=H('button','sn-b',X.copy);cp.type='button';c.appendChild(cp);var box=H('div','sn-teams');out.appendChild(c);out.appendChild(box);var last='';
    function draw(){var s=shuffle(n),T=[];for(var i=0;i<cnt;i++)T.push([]);s.forEach(function(x,i){T[i%cnt].push(x)});box.innerHTML='';last=T.map(function(m,i){return X.team+' '+(i+1)+'\n'+m.map(function(x){return '\u2022 '+x}).join('\n')}).join('\n\n');
      T.forEach(function(m,i){var d=H('div','sn-team');d.appendChild(H('b','',X.team+' '+(i+1)));m.forEach(function(x){d.appendChild(H('div','sn-nm',x))});box.appendChild(d)})}
    cp.onclick=function(){copy(last,function(ok){toast(ok?X.copied:X.copied)})};draw()};
  tr.onclick=function(){var n=names();if(!n.length)return;out.innerHTML='';var C={};var c=H('div','sn-row');var rs=H('button','sn-b',X.reset0);rs.type='button';c.appendChild(rs);var box=H('div','sn-track');out.appendChild(c);out.appendChild(box);
    function draw(){box.innerHTML='';n.forEach(function(x){var r=H('div','sn-tr');var b2=H('button','sn-tn',x);b2.type='button';var k=H('span','sn-cnt',String(C[x]||0));var m=H('button','sn-mini','\u2212');m.type='button';m.setAttribute('aria-label','-1');b2.onclick=function(){C[x]=(C[x]||0)+1;k.textContent=C[x];r.classList.add('sn-hit');setTimeout(function(){r.classList.remove('sn-hit')},250)};m.onclick=function(){C[x]=Math.max(0,(C[x]||0)-1);k.textContent=C[x]};r.appendChild(b2);r.appendChild(k);r.appendChild(m);box.appendChild(r)})}
    rs.onclick=function(){C={};draw()};draw()};
  b.appendChild(nm);b.appendChild(ta);b.appendChild(row);b.appendChild(out);b.appendChild(sl);drawSaved();
})}

/* ---- 2) flashcards ---- */
function openCards(){shell('\u{1F0CF}',X.cards,function(b){
  var D=ld('sn.cards.v1',{}),nm=H('input','sn-in'),ta=H('textarea','sn-ta');nm.placeholder=X.deck;ta.rows=7;ta.placeholder=X.cardsH;ta.setAttribute('aria-label',X.cardsH);
  var row=H('div','sn-row'),sv_=H('button','sn-b sn-main',X.save),st=H('button','sn-b',X.study);sv_.type=st.type='button';row.appendChild(sv_);row.appendChild(st);
  var sl=H('div','sn-saved'),view=H('div','sn-cview');
  function parse(){return lines(ta.value).map(function(l){var i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(c){return c[0]})}
  function drawSaved(){sl.innerHTML='';sl.appendChild(H('h4','',X.saved));var ks=Object.keys(D);if(!ks.length){sl.appendChild(H('p','sn-hint',X.none));return}
    ks.forEach(function(k){var r=H('div','sn-li');r.appendChild(H('span','sn-lt',k+'  ('+D[k].length+')'));var o=H('button','sn-b',X.load);o.type='button';o.onclick=function(){nm.value=k;ta.value=D[k].map(function(c){return c[0]+' | '+c[1]}).join('\n');study()};var d=H('button','sn-b sn-danger',X.del);d.type='button';d.onclick=function(){delete D[k];sv('sn.cards.v1',D);drawSaved()};r.appendChild(o);r.appendChild(d);sl.appendChild(r)})}
  var deck=[],ix=0,flipped=false;
  function show(){view.innerHTML='';if(!deck.length){view.appendChild(H('p','sn-hint',X.empty));return}
    var card=H('button','sn-card2'+(flipped?' sn-flip':''));card.type='button';var inn=H('div','sn-cin');var f=H('div','sn-cf');f.textContent=deck[ix][0];var bk=H('div','sn-cb');bk.textContent=deck[ix][1]||'\u2014';inn.appendChild(f);inn.appendChild(bk);card.appendChild(inn);
    card.onclick=function(){flipped=!flipped;card.classList.toggle('sn-flip',flipped)};
    var nav=H('div','sn-row sn-cnav');var pv=H('button','sn-b',X.prev),nx=H('button','sn-b sn-main',X.next),sh=H('button','sn-b',X.shuf),ed=H('button','sn-b',X.edit);pv.type=nx.type=sh.type=ed.type='button';
    var cn=H('span','sn-lab',(ix+1)+' '+X.of+' '+deck.length);
    pv.onclick=function(){ix=(ix-1+deck.length)%deck.length;flipped=false;show()};nx.onclick=function(){ix=(ix+1)%deck.length;flipped=false;show()};sh.onclick=function(){deck=shuffle(deck);ix=0;flipped=false;show()};ed.onclick=function(){view.innerHTML='';edit.hidden=false};
    nav.appendChild(pv);nav.appendChild(cn);nav.appendChild(nx);nav.appendChild(sh);nav.appendChild(ed);view.appendChild(H('p','sn-hint',X.flip));view.appendChild(card);view.appendChild(nav);edit.hidden=true}
  var edit=H('div','sn-edit');edit.appendChild(nm);edit.appendChild(ta);edit.appendChild(row);edit.appendChild(sl);
  function study(){deck=parse();ix=0;flipped=false;if(!deck.length){toast(X.need);return}show()}
  sv_.onclick=function(){var c=parse();if(!c.length){toast(X.need);return}var k=nm.value.trim()||('مجموعة '+(Object.keys(D).length+1));D[k]=c;sv('sn.cards.v1',D);nm.value=k;drawSaved();toast(X.saved2)};
  st.onclick=study;b.appendChild(view);b.appendChild(edit);drawSaved();
  if(!ta.value&&!Object.keys(D).length){ta.value='أ | ألف\nب | باء\nت | تاء'}
})}

/* ---- 3) private notes: they only ever live in their own window ---- */
var nw=null;
var notesLocked=false;
function notesWin(){
  try{if(nw&&!nw.closed&&nw.document&&nw.document.getElementById('t')){nw.focus();return nw}}catch(e){}
  var w=null;
  try{w=window.open('','sn_notes','width=420,height=620,menubar=no,toolbar=no,location=no,status=no')}catch(e){}
  if(!w||w.closed||typeof w.document==='undefined'){toast(X.popblock);return null}
  try{var d=w.document;d.open();d.write('<!doctype html><html dir="rtl"><meta charset="utf-8"><title>'+X.notes+'</title><body style="margin:0;font-family:system-ui,-apple-system,Tahoma,sans-serif;background:#fffdf5"></body></html>');d.close()}catch(e){}
  return w;
}
function fillNotes(w){
  if(!w||w.closed)return;
  var d=w.document;
  d.open();d.write('<!doctype html><html dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+X.notes+'</title><body style="margin:0;font-family:system-ui,-apple-system,Tahoma,sans-serif;background:#fffdf5;display:flex;flex-direction:column;height:100vh"><div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px;background:#14553f;color:#fff"><b style="font-size:15px">\u{1F4DD} '+X.notes+'</b><button id="h" style="border:0;border-radius:10px;padding:9px 12px;background:#b91c1c;color:#fff;font-weight:800;font-size:14px;cursor:pointer">'+X.hide+'</button></div><div style="padding:8px 12px;background:#fff8e6;color:#7a4b00;font-size:13px;font-weight:700;line-height:1.6;border-bottom:1px solid #f5c44e">'+X.share+'</div><textarea id="t" dir="auto" style="box-sizing:border-box;width:100%;flex:1;border:0;padding:14px;font-size:20px;line-height:1.75;background:#fffdf5;outline:0;resize:none"></textarea></body></html>');
  d.close();
  var t=d.getElementById('t');t.value=ld('sn.notes.v1','');
  t.oninput=function(){sv('sn.notes.v1',t.value)};
  d.getElementById('h').onclick=function(){sv('sn.notes.v1',t.value);try{w.close()}catch(e){}};
  w.addEventListener('storage',function(e){if(e.key==='sn.notes.v1'&&d.activeElement!==t)t.value=ld('sn.notes.v1','')});
  var tmr=setInterval(function(){if(w.closed){clearInterval(tmr);if(nw===w)nw=null;return}if(d.activeElement!==t){var v=ld('sn.notes.v1','');if(t.value!==v)t.value=v}},800);
  nw=w;setTimeout(function(){t.focus()},150);
}
function notesTap(ev){
  if(ev&&ev.preventDefault)ev.preventDefault();
  if(notesLocked){toast(X.honest);return false}
  var w=notesWin();
  if(!w)return false;
  sanadUnlocked().then(function(ok){
    if(!ok){try{w.close()}catch(e){};if(!showPaywall())lockPanel();return}
    if(w.__snReady){try{w.focus()}catch(e){};return}
    fillNotes(w);try{w.__snReady=1}catch(e){}toast(X.popok);
  });
  return false;
}
function notesFab(){
  var f=$('.sn-nf');
  if(!f){f=H('button','sn-nf','\u{1F4DD}');f.type='button';f.title=X.notes;f.setAttribute('aria-label',X.notes);f.onclick=notesTap;document.body.appendChild(f)}
  f.style.display=(notesLocked||document.body.classList.contains('sn-focus'))?'none':'';
}


/* ---- licence gate for the extras tools ---- */
var LIC_TTL=60000,licCache=null,licAt=0;
function b64d(s){s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function licToday(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function licVerify(c){
  return new Promise(function(res){
    if(!c||!c.publicKey)return res(true);
    var raw=null;try{raw=localStorage.getItem('tt.lic.unlock')}catch(e){}
    var code=null;
    if(raw){
      try{var j=JSON.parse(raw);code=(typeof j==='string')?j:(j&&(j.code||j.unlock||j.key))}catch(e){code=raw}
    }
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
  var t=$$('.tt-home .tt-tile').filter(function(e){return !e.classList.contains('sn-xt')})[0];
  if(t){t.click();return true}
  return false;
}
function lockPanel(){
  if($('.sn-lock'))return;
  var w=H('div','sn-lock');w.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(15,61,94,.55);display:flex;align-items:center;justify-content:center;padding:18px';
  var c=H('div','sn-lockcard');c.style.cssText='background:#fffdfa;color:#1f2937;border-radius:20px;max-width:340px;width:100%;padding:20px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.3);font:16px system-ui,sans-serif';
  var h=H('div','','\u{1F512} '+X.lockT);h.style.cssText='font-weight:800;font-size:19px;color:#14553f;margin-bottom:8px';
  var p1=H('div','',X.lockB);p1.style.cssText='line-height:1.8;margin-bottom:14px';
  var b=H('button','sn-b sn-main',X.lockGo);b.type='button';b.style.cssText='width:100%;background:#14553f;color:#fff;border:0;border-radius:12px;padding:12px;font:800 16px system-ui,sans-serif;cursor:pointer';
  b.onclick=function(){w.remove();if(!showPaywall())location.href='app.html'};
  var x=H('button','sn-b',X.lockNo);x.type='button';x.style.cssText='width:100%;margin-top:8px;background:#fff;color:#374151;border:1px solid #cbd5e1;border-radius:12px;padding:10px;font:600 15px system-ui,sans-serif;cursor:pointer';
  x.onclick=function(){w.remove()};
  c.appendChild(h);c.appendChild(p1);c.appendChild(b);c.appendChild(x);w.appendChild(c);document.body.appendChild(w);
}
function gated(fn){
  return function(ev){
    var self=this,args=arguments;
    sanadUnlocked().then(function(ok){
      if(ok)return fn.apply(self,args);
      if(!showPaywall())lockPanel();
    });
    if(ev&&ev.preventDefault)ev.preventDefault();
    return false;
  };
}

/* ---- 4) timer cues ---- */
var tm={last:null,run:0,warned:false,upShown:false};
function chime(freqs){try{var on=$$('.tt-full:not([hidden]) button[aria-pressed]').some(function(b){return /\u{1F50A}/u.test(b.textContent)});if(!on)return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;var c=new A(),t=c.currentTime;freqs.forEach(function(f,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+i*.22);g.gain.exponentialRampToValueAtTime(0.14,t+i*.22+.03);g.gain.exponentialRampToValueAtTime(0.0001,t+i*.22+.45);o.connect(g);g.connect(c.destination);o.start(t+i*.22);o.stop(t+i*.22+.5)});setTimeout(function(){try{c.close()}catch(e){}},1800)}catch(e){}}
function timer(){
  var f=$('.tt-full:not([hidden]) .tt-body-timer');var ck=f&&$('.tt-clock',f);
  if(!ck){tm.last=null;tm.warned=false;tm.upShown=false;var o=$('.sn-up');if(o)o.remove();return}
  var m=/(\d+):(\d+)/.exec(ck.textContent);if(!m)return;var s=(+m[1])*60+(+m[2]);
  if(tm.last!=null&&s>tm.last+1){tm.warned=false;tm.upShown=false;var o2=$('.sn-up');if(o2)o2.remove();ck.classList.remove('sn-last')}
  var running=tm.last!=null&&s<tm.last;
  if(s>60){ck.classList.remove('sn-last')}
  if(s<=60&&s>0&&running&&!tm.warned){tm.warned=true;ck.classList.add('sn-last');toast('\u23F3 '+X.min1);chime([660,660])}
  if(s<=60&&s>0&&running)ck.classList.add('sn-last');
  if(s===0&&tm.last!=null&&tm.last>0&&!tm.upShown){tm.upShown=true;ck.classList.remove('sn-last');chime([784,659,523]);
    var u=H('div','sn-up');var bx=H('div','sn-upbox');bx.appendChild(H('div','sn-upi','\u23F0'));bx.appendChild(H('div','sn-upt',X.up));var ok=H('button','sn-b sn-main',X.ok);ok.type='button';ok.onclick=function(){u.remove()};bx.appendChild(ok);u.appendChild(bx);u.onclick=function(e){if(e.target===u)u.remove()};document.body.appendChild(u);setTimeout(function(){if(u.parentNode)u.remove()},9000)}
  tm.last=s;
}

/* ---- 5) new class ---- */
var ncBusy=false;
function vis(b){return !b.disabled&&(b.offsetParent||b.getClientRects().length)}
function clickIn(root,txt){var n=0;$$('button',root).forEach(function(b){if(vis(b)&&b.textContent.indexOf(txt)>-1){b.click();n++}});return n}
function confirmModal(){var m=$('.bd-modal');if(!m)return false;var x=$$('button',m).filter(function(b){return /\u0645\u062a\u0623\u0643\u062f|\u062a\u0623\u0643\u064a\u062f|\u0646\u0639\u0645/.test(b.textContent)&&!/\u0625\u0644\u063a\u0627\u0621/.test(b.textContent)})[0];if(x){x.click();return true}return false}
function tileByName(nm){return $$('.tt-home .tt-tile').filter(function(t){return t.textContent.indexOf(nm)>-1})[0]}
function backBtn(){var b=$('.tt-full:not([hidden]) .tt-back');if(b)b.click()}
function step(fn,ms){return new Promise(function(r){try{fn()}catch(e){}setTimeout(r,ms||300)})}
function newClass(){
  if(ncBusy)return;ncBusy=true;
  var jobs=[];
  function tool(nm,btns){
    jobs.push(function(){backBtn();return 300});
    jobs.push(function(){var t=tileByName(nm);if(t)t.click();return 420});
    btns.forEach(function(txt){jobs.push(function(){clickIn($('.tt-full:not([hidden])'),txt);confirmModal();return 380})});
  }
  tool('\u0645\u0633\u0627\u0628\u0642\u0629 \u0627\u0644\u0641\u0631\u0642',['\u062a\u0635\u0641\u064a\u0631 \u0627\u0644\u0646\u0642\u0627\u0637']);
  tool('\u0645\u0624\u0642\u0651\u062a',['\u0625\u0639\u0627\u062f\u0629']);
  tool('\u0628\u0646\u062c\u0648',['\u0627\u0628\u062f\u0623 \u0645\u0646 \u062c\u062f\u064a\u062f']);
  tool('\u0633\u0644\u0633\u0644\u0629 \u0627\u0644\u0643\u0644\u0645\u0627\u062a',['\u0633\u0644\u0633\u0644\u0629 \u062c\u062f\u064a\u062f\u0629']);
  tool('\u0639\u062c\u0644\u0629 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631',['\u0625\u0631\u062c\u0627\u0639 \u0627\u0644\u0643\u0644']);
  jobs.push(function(){backBtn();return 300});
  var p=Promise.resolve();
  jobs.forEach(function(j){p=p.then(function(){return new Promise(function(r){setTimeout(r,j())})})});
  p.then(function(){ncBusy=false;toast('\u2705 '+X.newdone)});
}


/* ---- 5) Quran games world: own file, loaded on first open ---- */
var qBusy=false;
var QURAN_ENTRY=false; /* flip to true to reveal the games world */
function qEntryCss(){if(document.getElementById('snq-entry-css'))return;var st=document.createElement('style');st.id='snq-entry-css';
 st.textContent='.sn-qentry{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:14px 16px;border:0;border-radius:18px;background:linear-gradient(150deg,#0d6b4a,#0a4d36);box-shadow:0 8px 22px rgba(10,77,54,.28);cursor:pointer;font-family:inherit;text-align:start;color:#f7e7b0}'+
 '.sn-qentry .sn-qe-ic{font-size:28px;line-height:1}'+'.sn-qentry .sn-qe-t{display:flex;flex-direction:column;gap:2px}'+
 '.sn-qentry b{font-size:19px;color:#f7e7b0}'+'.sn-qentry small{font-size:13px;color:#d9cfae}'+
 '.sn-qentry .sn-qe-arrow{margin-inline-start:auto;font-size:22px;color:#d4af37}';
 document.head.appendChild(st)}
function openQuran(){
  qEntryCss();
  if(window.SNQ){window.SNQ.world();return}
  if(qBusy)return;qBusy=true;
  var s=document.createElement('script');s.src='quran.js?v=1';s.async=true;
  s.onload=function(){qBusy=false;if(window.SNQ)window.SNQ.world();else toast(AR?'مش قادر أفتح عالم الألعاب':'Could not open the games world')};
  s.onerror=function(){qBusy=false;toast(AR?'مش قادر أحمّل عالم الألعاب دلوقتي. جرّبي تاني.':'Could not load the games world. Try again.')};
  document.head.appendChild(s);
}

/* ---- home integration ---- */
function home(){
  var h=$('.tt-home');if(!h){return}
  if(!h.querySelector('.sn-xt')){
    function tile(ic,nm,fn){var t=H('button','tt-tile sn-xt');t.type='button';var a=H('span','tt-tile-ic',ic);a.setAttribute('aria-hidden','true');t.appendChild(a);t.appendChild(H('span','tt-tile-n',nm));t.onclick=fn;h.appendChild(t)}
    tile('\u{1F465}',X.lists,gated(openLists));tile('\u{1F0CF}',X.cards,gated(openCards));tile('\u{1F4DD}',X.notes,notesTap);
  }
  var app=h.parentNode;
  if(QURAN_ENTRY&&app&&!app.querySelector('.sn-qentry')){
    qEntryCss();
    var qe=H('button','sn-qentry');qe.type='button';
    qe.appendChild(H('span','sn-qe-ic','\u{1F4D6}'));
    var qt=H('span','sn-qe-t');qt.appendChild(H('b','',AR?'عالم ألعاب القرآن':'Quran games world'));qt.appendChild(H('small','',AR?'اثنتا عشرة لعبة لمعلّمي القرآن':'Twelve games for Quran teachers'));qe.appendChild(qt);
    qe.appendChild(H('span','sn-qe-arrow',AR?'\u2039':'\u203A'));
    qe.onclick=gated(openQuran);
    app.insertBefore(qe,h);
  }
  if(app&&!app.querySelector('.sn-newc')){var b=H('button','sn-newc',X.newc);b.type='button';b.onclick=newClass;var anchor=$('.tt-row',app)||$('.tt-modes',app);if(anchor&&anchor.parentNode===app)app.insertBefore(b,anchor.nextSibling);else app.insertBefore(b,h)}
  var act=$('.tt-modes button.tt-on');var allMode=!act||/\u0643\u0644 \u0627\u0644\u0623\u062f\u0648\u0627\u062a|All tools/i.test(act.textContent);
  $$('.sn-xt',h).forEach(function(t){t.style.display=allMode?'':'none'})
}
function tick(){try{home();timer();notesFab()}catch(e){}}
/* the lesson room needs a real handle on this window: close it for real, and lock it */
try{
  window.snNotesApi={
    isOpen:function(){try{return !!(nw&&!nw.closed)}catch(e){return false}},
    close:function(){var did=false;try{if(nw&&!nw.closed){nw.close();did=true}}catch(e){}try{nw=null}catch(e){}try{notesFab()}catch(e){}return did},
    lock:function(on){notesLocked=!!on;try{notesFab()}catch(e){}},
    isLocked:function(){return !!notesLocked}
  };
}catch(e){}
var busy=false;new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){busy=false;tick()},60)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
setInterval(timer,500);tick();
})();
