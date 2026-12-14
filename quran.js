/* Sanad - Quran games world. Self-contained; extras.js only injects it. */
(function(){
'use strict';
if(window.SNQ)return;
var AR=true;try{AR=JSON.parse(localStorage.getItem('tt.lang.v1'))!=='en'}catch(e){}
var T=AR?{
 title:'عالم الألعاب',sub:'اثنتا عشرة لعبة لمعلّمي القرآن. كل لعبة عالم لوحدها.',
 back:'◀ رجوع',play:'ابدأ اللعب',setup:'إعداد اللعبة',start:'ابدأ',next:'التالي',prev:'السابق',check:'تحقق',show:'أظهر',hide:'إخفاء',
 score:'النقاط',time:'الوقت',team:'الفريق',teams:'فرق',solo:'فردي',level:'المستوى',easy:'سهل',mid:'متوسط',hard:'صعب',
 win:'أحسنت!',lose:'حاول تاني',again:'العبي تاني',close:'إغلاق',saved:'✅ محفوظ',need:'اختاري سورة أولًا',need2:'اكتبي عنصرين على الأقل',
 pickSurah:'السورة',from:'من آية',to:'إلى آية',surahAll:'السورة كلها',loading:'بنجهّز الآيات…',
 offNoCache:'السورة دي محتاجة إنترنت أول مرة بس. افتحيها مرة واحدة والنت شغال وبعدها هتشتغل أوفلاين.',
 badSource:'مصدرين القرآن اختلفوا في السورة دي، فمش هنستخدمها لحد ما نراجعها. جرّبي سورة تانية.',
 pick:'اختاري',q:'سؤال',answer:'الإجابة',addQ:'➕ ضيفي سؤال',delQ:'حذف',yourQ:'أسئلتك',none:'مفيش بعد',
 result:'النتيجة',points:'نقطة',badge:'وسام',cert:'شهادة',mute:'الصوت',on:'مفتوح',off:'مقفول',help:'طريقة اللعب'
}:{
 title:'Games world',sub:'Twelve games for Quran teachers. Each game is its own world.',
 back:'◀ Back',play:'Play',setup:'Set up the game',start:'Start',next:'Next',prev:'Previous',check:'Check',show:'Show',hide:'Hide',
 score:'Score',time:'Time',team:'Team',teams:'Teams',solo:'Solo',level:'Level',easy:'Easy',mid:'Medium',hard:'Hard',
 win:'Well done!',lose:'Try again',again:'Play again',close:'Close',saved:'✅ Saved',need:'Pick a surah first',need2:'Type at least two items',
 pickSurah:'Surah',from:'From ayah',to:'To ayah',surahAll:'Whole surah',loading:'Preparing the ayat…',
 offNoCache:'This surah needs internet once. Open it one time while online and it will work offline after that.',
 badSource:'The two Quran sources disagree on this surah, so it will not be used until we check it. Try another surah.',
 pick:'Pick',q:'Question',answer:'Answer',addQ:'➕ Add question',delQ:'Delete',yourQ:'Your questions',none:'Nothing yet',
 result:'Result',points:'points',badge:'Badge',cert:'Certificate',mute:'Sound',on:'On',off:'Off',help:'How to play'
};
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function norm(s){return String(s||'').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,'').trim()}
function today(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}

var QIDX=[{"n":1,"name":"الفاتحة","v":7},{"n":2,"name":"البقرة","v":286},{"n":3,"name":"آل عمران","v":200},{"n":4,"name":"النساء","v":176},{"n":5,"name":"المائدة","v":120},{"n":6,"name":"الأنعام","v":165},{"n":7,"name":"الأعراف","v":206},{"n":8,"name":"الأنفال","v":75},{"n":9,"name":"التوبة","v":129},{"n":10,"name":"يونس","v":109},{"n":11,"name":"هود","v":123},{"n":12,"name":"يوسف","v":111},{"n":13,"name":"الرعد","v":43},{"n":14,"name":"ابراهيم","v":52},{"n":15,"name":"الحجر","v":99},{"n":16,"name":"النحل","v":128},{"n":17,"name":"الإسراء","v":111},{"n":18,"name":"الكهف","v":110},{"n":19,"name":"مريم","v":98},{"n":20,"name":"طه","v":135},{"n":21,"name":"الأنبياء","v":112},{"n":22,"name":"الحج","v":78},{"n":23,"name":"المؤمنون","v":118},{"n":24,"name":"النور","v":64},{"n":25,"name":"الفرقان","v":77},{"n":26,"name":"الشعراء","v":227},{"n":27,"name":"النمل","v":93},{"n":28,"name":"القصص","v":88},{"n":29,"name":"العنكبوت","v":69},{"n":30,"name":"الروم","v":60},{"n":31,"name":"لقمان","v":34},{"n":32,"name":"السجدة","v":30},{"n":33,"name":"الأحزاب","v":73},{"n":34,"name":"سبإ","v":54},{"n":35,"name":"فاطر","v":45},{"n":36,"name":"يس","v":83},{"n":37,"name":"الصافات","v":182},{"n":38,"name":"ص","v":88},{"n":39,"name":"الزمر","v":75},{"n":40,"name":"غافر","v":85},{"n":41,"name":"فصلت","v":54},{"n":42,"name":"الشورى","v":53},{"n":43,"name":"الزخرف","v":89},{"n":44,"name":"الدخان","v":59},{"n":45,"name":"الجاثية","v":37},{"n":46,"name":"الأحقاف","v":35},{"n":47,"name":"محمد","v":38},{"n":48,"name":"الفتح","v":29},{"n":49,"name":"الحجرات","v":18},{"n":50,"name":"ق","v":45},{"n":51,"name":"الذاريات","v":60},{"n":52,"name":"الطور","v":49},{"n":53,"name":"النجم","v":62},{"n":54,"name":"القمر","v":55},{"n":55,"name":"الرحمن","v":78},{"n":56,"name":"الواقعة","v":96},{"n":57,"name":"الحديد","v":29},{"n":58,"name":"المجادلة","v":22},{"n":59,"name":"الحشر","v":24},{"n":60,"name":"الممتحنة","v":13},{"n":61,"name":"الصف","v":14},{"n":62,"name":"الجمعة","v":11},{"n":63,"name":"المنافقون","v":11},{"n":64,"name":"التغابن","v":18},{"n":65,"name":"الطلاق","v":12},{"n":66,"name":"التحريم","v":12},{"n":67,"name":"الملك","v":30},{"n":68,"name":"القلم","v":52},{"n":69,"name":"الحاقة","v":52},{"n":70,"name":"المعارج","v":44},{"n":71,"name":"نوح","v":28},{"n":72,"name":"الجن","v":28},{"n":73,"name":"المزمل","v":20},{"n":74,"name":"المدثر","v":56},{"n":75,"name":"القيامة","v":40},{"n":76,"name":"الانسان","v":31},{"n":77,"name":"المرسلات","v":50},{"n":78,"name":"النبإ","v":40},{"n":79,"name":"النازعات","v":46},{"n":80,"name":"عبس","v":42},{"n":81,"name":"التكوير","v":29},{"n":82,"name":"الإنفطار","v":19},{"n":83,"name":"المطففين","v":36},{"n":84,"name":"الإنشقاق","v":25},{"n":85,"name":"البروج","v":22},{"n":86,"name":"الطارق","v":17},{"n":87,"name":"الأعلى","v":19},{"n":88,"name":"الغاشية","v":26},{"n":89,"name":"الفجر","v":30},{"n":90,"name":"البلد","v":20},{"n":91,"name":"الشمس","v":15},{"n":92,"name":"الليل","v":21},{"n":93,"name":"الضحى","v":11},{"n":94,"name":"الشرح","v":8},{"n":95,"name":"التين","v":8},{"n":96,"name":"العلق","v":19},{"n":97,"name":"القدر","v":5},{"n":98,"name":"البينة","v":8},{"n":99,"name":"الزلزلة","v":8},{"n":100,"name":"العاديات","v":11},{"n":101,"name":"القارعة","v":11},{"n":102,"name":"التكاثر","v":8},{"n":103,"name":"العصر","v":3},{"n":104,"name":"الهمزة","v":9},{"n":105,"name":"الفيل","v":5},{"n":106,"name":"قريش","v":4},{"n":107,"name":"الماعون","v":7},{"n":108,"name":"الكوثر","v":3},{"n":109,"name":"الكافرون","v":6},{"n":110,"name":"النصر","v":3},{"n":111,"name":"المسد","v":5},{"n":112,"name":"الإخلاص","v":4},{"n":113,"name":"الفلق","v":5},{"n":114,"name":"الناس","v":6}];

/* ---------- Quran data: two sources, cross-checked, cached on the device ---------- */
var DB=null;
function db(){return new Promise(function(res,rej){
  if(DB)return res(DB);
  try{var r=indexedDB.open('snq',1);
    r.onupgradeneeded=function(){try{r.result.createObjectStore('surah',{keyPath:'n'})}catch(e){}};
    r.onsuccess=function(){DB=r.result;res(DB)};
    r.onerror=function(){rej(r.error)};
  }catch(e){rej(e)}
})}
function cacheGet(n){return db().then(function(d){return new Promise(function(res){
  try{var t=d.transaction('surah','readonly').objectStore('surah').get(n);
    t.onsuccess=function(){res(t.result||null)};t.onerror=function(){res(null)}}catch(e){res(null)}})})}
function cachePut(n,arr){return db().then(function(d){return new Promise(function(res){
  try{var t=d.transaction('surah','readwrite').objectStore('surah').put({n:n,ayat:arr,ts:Date.now()});
    t.onsuccess=function(){res(true)};t.onerror=function(){res(false)}}catch(e){res(false)}})})}
function jget(u,ms){return new Promise(function(res,rej){
  var c=new AbortController();var to=setTimeout(function(){c.abort()},ms||12000);
  fetch(u,{cache:'no-store',signal:c.signal}).then(function(r){clearTimeout(to);if(!r.ok)throw new Error('http '+r.status);return r.json()}).then(res,function(e){clearTimeout(to);rej(e)})})}
function srcQuranCom(n){return jget('https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number='+n).then(function(j){
  var v=(j&&j.verses)||[];return v.map(function(x){return String(x.text_uthmani||'').trim()}).filter(Boolean)})}
function srcAlQuran(n){return jget('https://api.alquran.cloud/v1/surah/'+n+'/quran-uthmani').then(function(j){
  var a=(j&&j.data&&j.data.ayahs)||[];return a.map(function(x){return String(x.text||'').trim()}).filter(Boolean)})}
var mem={};
function getSurah(n,force){
  n=parseInt(n,10);
  if(mem[n])return Promise.resolve(mem[n]);
  return cacheGet(n).then(function(c){
    if(c&&c.ayat&&c.ayat.length&&!force){mem[n]=c.ayat;return c.ayat}
    if(!navigator.onLine)return null;
    return Promise.all([srcQuranCom(n).catch(function(){return null}),srcAlQuran(n).catch(function(){return null})]).then(function(r){
      var a=r[0],b=r[1];
      if(!a||!b||!a.length||!b.length)return null;
      if(a.length!==b.length)return {bad:true};
      var BSM='بسماللهالرحمنالرحيم';
      var skel=function(x){var n=norm(x);if(n.indexOf(BSM)===0)n=n.slice(BSM.length);return n};
      for(var i=0;i<a.length;i++){if(skel(a[i])!==skel(b[i]))return {bad:true}}
      mem[n]=a;cachePut(n,a);return a;
    })
  });
}
/* ---------- sound (generated, optional) ---------- */
var SND={on:ls('snq.snd',true),ctx:null};
function beep(freqs,dur){
  if(!SND.on)return;
  try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    if(!SND.ctx)SND.ctx=new A();
    var c=SND.ctx,t=c.currentTime;(freqs||[660]).forEach(function(f,i){
      var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t+i*0.12);g.gain.exponentialRampToValueAtTime(0.12,t+i*0.12+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.12+(dur||0.25));
      o.connect(g);g.connect(c.destination);o.start(t+i*0.12);o.stop(t+i*0.12+(dur||0.25)+0.05)})}catch(e){}
}
function sndOk(){beep([784,1047],0.22)}
function sndNo(){beep([330,262],0.25)}
function sndWin(){beep([523,659,784,1047],0.3)}

/* ---------- look: emerald and gold, geometric, one world ---------- */
function css(){
  if(document.getElementById('snq-css'))return;
  var s=document.createElement('style');s.id='snq-css';
  s.textContent=[
  '.snq{position:fixed;inset:0;z-index:99997;display:flex;flex-direction:column;background:radial-gradient(120% 90% at 50% 0%,#0d6b4a 0%,#0a4d36 45%,#073527 100%);color:#f6f1e3;font-family:system-ui,-apple-system,Tahoma,sans-serif;overflow:hidden}',
  '.snq:before{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml;utf8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 80 80\'%3E%3Cg fill=\'none\' stroke=\'%23d4af37\' stroke-opacity=\'.16\' stroke-width=\'1\'%3E%3Cpath d=\'M40 4 L52 16 L64 4 L64 28 L76 40 L64 52 L76 64 L52 76 L40 64 L28 76 L16 64 L4 76 L4 52 L-8 40 L4 28 L-8 16 L16 4 L28 16 Z\'/%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'12\'/%3E%3C/g%3E%3C/svg%3E");opacity:.5;pointer-events:none}',
  '.snq-bar{position:relative;display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0));border-bottom:1px solid rgba(212,175,55,.35)}',
  '.snq-bar h1{font-size:19px;margin:0;font-weight:800;color:#f7e7b0;letter-spacing:.2px}',
  '.snq-bar .snq-sp{margin-inline-start:auto;display:flex;gap:8px}',
  '.snq-btn{border:1px solid rgba(212,175,55,.55);background:rgba(255,255,255,.07);color:#f7e7b0;border-radius:12px;padding:9px 14px;font:700 15px system-ui,Tahoma,sans-serif;cursor:pointer;font-family:inherit}',
  '.snq-btn.snq-main{background:linear-gradient(180deg,#d4af37,#b8912a);color:#2b2103;border-color:#e6c76a;font-weight:900}',
  '.snq-btn.snq-ghost{background:transparent}',
  '.snq-btn:active{transform:translateY(1px)}',
  '.snq-body{position:relative;flex:1;overflow:auto;padding:14px 14px 30px}',
  '.snq-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
  '.snq-card{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 10px 12px;border-radius:20px;border:1px solid rgba(212,175,55,.4);background:linear-gradient(170deg,rgba(255,255,255,.13),rgba(255,255,255,.05));box-shadow:0 10px 24px rgba(0,0,0,.25);cursor:pointer;font-family:inherit;color:#f6f1e3;text-align:center;overflow:hidden}',
  '.snq-card:after{content:"";position:absolute;inset:0;background:radial-gradient(80% 60% at 50% 0%,rgba(212,175,55,.18),transparent 70%);pointer-events:none}',
  '.snq-card svg{width:58px;height:58px}',
  '.snq-card b{font-size:14.5px;font-weight:800;line-height:1.35}',
  '.snq-card small{font-size:11.5px;opacity:.72;line-height:1.3}',
  '.snq-pane{background:rgba(255,255,255,.07);border:1px solid rgba(212,175,55,.3);border-radius:18px;padding:14px;margin:0 0 12px}',
  '.snq-h{font-size:16px;font-weight:800;color:#f7e7b0;margin:0 0 8px}',
  '.snq-t{font-size:13.5px;line-height:1.8;opacity:.85;margin:0 0 10px}',
  '.snq-ta,.snq-in,.snq-sel{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(212,175,55,.45);background:rgba(0,0,0,.25);color:#fff;padding:10px 12px;font:16px system-ui,Tahoma,sans-serif;font-family:inherit}',
  '.snq-ta{min-height:84px;resize:vertical;line-height:1.9}',
  '.snq-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}',
  '.snq-chip{border-radius:999px;padding:8px 14px;border:1px solid rgba(212,175,55,.5);background:rgba(255,255,255,.06);color:#f6f1e3;font:700 14px system-ui,Tahoma,sans-serif;cursor:pointer;font-family:inherit}',
  '.snq-chip.snq-on{background:linear-gradient(180deg,#d4af37,#b8912a);color:#2b2103;border-color:#e6c76a}',
  '.snq-q{background:rgba(0,0,0,.22);border:1px solid rgba(212,175,55,.3);border-radius:16px;padding:16px;font-size:20px;line-height:2;margin:10px 0;text-align:center;min-height:70px}',
  '.snq-ayah{font-size:23px;line-height:2.2;text-align:center;padding:14px 10px}',
  '.snq-hid{background:rgba(212,175,55,.22);color:transparent;border-radius:8px;padding:2px 10px;letter-spacing:3px}',
  '.snq-rev{background:rgba(212,175,55,.35);border-radius:8px;padding:2px 6px;color:#fff8dc}',
  '.snq-ok{background:rgba(34,197,94,.22);border-color:#22c55e}',
  '.snq-no{background:rgba(239,68,68,.22);border-color:#ef4444}',
  '.snq-card2{display:block;width:100%;text-align:start;margin:7px 0;padding:12px 14px;border-radius:14px;border:1px solid rgba(212,175,55,.4);background:rgba(255,255,255,.08);color:#fff;font:17px/1.9 system-ui,Tahoma,sans-serif;cursor:pointer;font-family:inherit}',
  '.snq-card2.snq-sel{border-color:#d4af37;background:rgba(212,175,55,.18)}',
  '.snq-meter{height:10px;border-radius:999px;background:rgba(255,255,255,.15);overflow:hidden;margin:8px 0}',
  '.snq-meter i{display:block;height:100%;background:linear-gradient(90deg,#d4af37,#f0d97a);width:0;transition:width .4s}',
  '.snq-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#f7e7b0;color:#2b2103;padding:10px 16px;border-radius:999px;font:800 15px system-ui,Tahoma,sans-serif;z-index:100000;box-shadow:0 8px 24px rgba(0,0,0,.35)}',
  '.snq-win{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:rgba(3,26,19,.72);padding:18px}',
  '.snq-winc{background:linear-gradient(170deg,#0f5c40,#0a3f2d);border:1px solid rgba(212,175,55,.6);border-radius:24px;padding:22px;max-width:340px;width:100%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5)}',
  '.snq-winc h2{margin:0 0 6px;color:#f7e7b0;font-size:24px}',
  '.snq-winc .snq-big{font-size:40px;font-weight:900;color:#f0d97a;margin:6px 0}',
  '.snq-star{position:absolute;font-size:22px;pointer-events:none;animation:snqfall 1.6s ease-in forwards}',
  '@keyframes snqfall{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(60vh) rotate(320deg);opacity:0}}',
  '.snq-spin{animation:snqrot .6s ease}@keyframes snqrot{to{transform:rotate(360deg)}}',
  '.snq-set{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}',
  '.snq-setg{display:flex;gap:6px;align-items:center;background:rgba(0,0,0,.18);border:1px solid rgba(212,175,55,.25);border-radius:14px;padding:6px 8px}',
  '.snq-setl{font-size:12px;opacity:.75;margin-inline-end:4px}',
  '.snq-hud{position:fixed;bottom:0;left:0;right:0;z-index:99999;background:linear-gradient(0deg,#062e21,rgba(6,46,33,.92));border-top:1px solid rgba(212,175,55,.5);padding:8px 12px}',
  '.snq-hud-t{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}',
  '.snq-hud-team{font-size:13px;font-weight:800;color:#d9cfae;padding:4px 10px;border-radius:999px;border:1px solid transparent}',
  '.snq-hud-team.snq-act{color:#2b2103;background:linear-gradient(180deg,#d4af37,#b8912a)}',
  '.snq-hud-clock{font-size:14px;font-weight:900;color:#f7e7b0}',
  '.snq-cert{margin:10px 0;border:2px solid #d4af37;border-radius:18px;padding:14px;background:linear-gradient(160deg,#0d6b4a,#073527);text-align:center}',
  '.snq-cert-t{font-size:13px;color:#d9cfae}',
  '.snq-cert-n{font-size:26px;font-weight:900;color:#f7e7b0;margin:8px 0}',
  '.snq-cert-b{font-size:14px;color:#e8dfc4}',
  '.snq-cert-d{font-size:12px;opacity:.7;margin-top:8px}',
  '.snq-scene{display:flex;gap:12px;align-items:center;margin:0 0 12px;padding:12px;border-radius:18px;background:linear-gradient(135deg,rgba(0,0,0,.22),rgba(212,175,55,.10));border:1px solid rgba(212,175,55,.28)}',
  '.snq-scene svg{width:56px;height:56px;flex:none}',
  '.snq-scene .snq-scene-t{display:flex;flex-direction:column;gap:3px}',
  '.snq-scene b{font-size:14.5px;color:#f7e7b0}',
  '.snq-scene small{font-size:12.5px;opacity:.8;line-height:1.5}',
  '.snq-hero{position:relative;border-radius:22px;padding:16px;margin:0 0 14px;background:linear-gradient(160deg,rgba(212,175,55,.22),rgba(255,255,255,.05));border:1px solid rgba(212,175,55,.45);overflow:hidden}',
  '.snq-hero h2{margin:0 0 4px;font-size:20px;color:#f7e7b0}',
  '.snq-hero p{margin:0 0 10px;font-size:13px;opacity:.85}',
  '.snq-hero .snq-pt{display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:#f0d97a;margin-bottom:6px}',
  '[data-g="treasure"]{--acc:#c9a227}[data-g="tajweed"]{--acc:#7bbf9a}[data-g="race"]{--acc:#d98a4a}[data-g="order"]{--acc:#9c8ad4}[data-g="similar"]{--acc:#63b3c9}[data-g="wheel"]{--acc:#d4af37}[data-g="listen"]{--acc:#b07ad4}[data-g="who"]{--acc:#5aa9a3}[data-g="tower"]{--acc:#c98a5a}[data-g="memory"]{--acc:#8abf63}[data-g="expert"]{--acc:#e0b84a}[data-g="journey"]{--acc:#6aa9d4}',
  '.snq-bar{border-bottom-color:var(--acc,#d4af37)}',
  '.snq-card:hover{border-color:var(--acc,#d4af37)}',
  '.snq-gate{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 10px}',
  '.snq-badge{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:6px 12px;background:rgba(212,175,55,.18);border:1px solid rgba(212,175,55,.5);font-size:12.5px;font-weight:800;color:#f7e7b0}'
  ].join('');
  document.head.appendChild(s);
}
function svgIcon(k){
  var g='stroke="#d4af37" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  var m={
   treasure:'<rect x="8" y="26" width="48" height="28" rx="5" '+g+'/><path d="M8 34h48" '+g+'/><path d="M24 26v-6a12 12 0 0 1 24 0v6" '+g+'/><circle cx="32" cy="42" r="4" fill="#d4af37"/>',
   tajweed:'<circle cx="26" cy="26" r="14" '+g+'/><path d="M36 36l14 14" '+g+'/><path d="M20 24h12M20 30h8" '+g+'/>',
   horse:'<path d="M12 48c6-4 8-12 12-18 3-4 8-6 12-4l6-6 2 8 8 4-8 4c0 8-4 14-12 16" '+g+'/><path d="M18 48h28" '+g+'/>',
   order:'<rect x="10" y="10" width="44" height="12" rx="3" '+g+'/><rect x="10" y="26" width="44" height="12" rx="3" '+g+'/><rect x="10" y="42" width="44" height="12" rx="3" '+g+'/>',
   similar:'<rect x="8" y="14" width="30" height="20" rx="4" '+g+'/><rect x="26" y="28" width="30" height="20" rx="4" '+g+'/>',
   wheel:'<circle cx="32" cy="32" r="20" '+g+'/><path d="M32 12v40M12 32h40M18 18l28 28M46 18L18 46" '+g+'/>',
   ear:'<path d="M22 44c-6-4-8-12-4-18 4-7 14-9 20-4 5 4 6 12 2 16-3 3-6 2-6 6 0 3 2 4 2 6" '+g+'/><circle cx="26" cy="26" r="3" fill="#d4af37"/>',
   letter:'<path d="M14 46V22a6 6 0 0 1 12 0v24" '+g+'/><path d="M34 46V18" '+g+'/><path d="M34 30c8 0 12 4 12 8s-4 8-12 8" '+g+'/>',
   tower:'<path d="M18 52h28M22 52V26l10-12 10 12v26" '+g+'/><path d="M26 34h12M26 42h12" '+g+'/>',
   memory:'<rect x="10" y="14" width="20" height="28" rx="3" '+g+'/><rect x="34" y="22" width="20" height="28" rx="3" '+g+'/>',
   crown:'<path d="M12 46l-4-24 12 8 12-16 12 16 12-8-4 24z" '+g+'/><path d="M12 50h40" '+g+'/>',
   map:'<path d="M8 16l16-6 16 6 16-6v36l-16 6-16-6-16 6z" '+g+'/><path d="M24 10v36M40 16v36" '+g+'/>'
  };
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+(m[k]||m.map)+'</svg>';
}
function toast(msg){var t=el('div','snq-toast',msg);document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}

/* ---------- shared layer: teams, timer, difficulty, leaderboard, badges, certificate ---------- */
var CFG={teams:1,timer:0,level:'mid'};
function cfgFor(id){var c=ls('snq.cfg',{});return c[id]||{teams:1,timer:0,level:'mid'}}
function setCfg(id,v){var c=ls('snq.cfg',{});c[id]=v;lsSet('snq.cfg',c)}
function settingsRow(id,onChange){
  var c=cfgFor(id);CFG=c;
  var row=el('div','snq-set');
  function group(label,opts,key,fmt){
    var g=el('div','snq-setg');g.appendChild(el('span','snq-setl',label));
    opts.forEach(function(o){
      var b2=el('button','snq-chip'+(String(c[key])===String(o.v)?' snq-on':''),fmt?fmt(o):o.t);b2.type='button';
      b2.onclick=function(){c[key]=o.v;setCfg(id,c);CFG=c;Array.prototype.forEach.call(g.querySelectorAll('.snq-chip'),function(x){x.classList.remove('snq-on')});b2.classList.add('snq-on');if(onChange)onChange(c)};
      g.appendChild(b2);
    });
    row.appendChild(g);
  }
  group(AR?'فرق':'Teams',[{v:1,t:'١'},{v:2,t:'٢'},{v:3,t:'٣'},{v:4,t:'٤'}],'teams');
  group(AR?'وقت':'Time',[{v:0,t:'بدون'},{v:30,t:'٣٠'},{v:60,t:'٦٠'},{v:90,t:'٩٠'}],'timer',function(o){return AR?o.t:({0:'off',30:'30',60:'60',90:'90'})[o.v]});
  group(AR?'مستوى':'Level',[{v:'easy',t:AR?'سهل':'Easy'},{v:'mid',t:AR?'متوسط':'Mid'},{v:'hard',t:AR?'صعب':'Hard'}],'level');
  return row;
}
var HUD=null,HUDT=null,ACTIVE=0,SCORES=[],HUDLEFT=0;
function hudStop(){if(HUDT){clearInterval(HUDT);HUDT=null}if(HUD){HUD.remove();HUD=null}if(window.__snqObs){window.__snqObs.disconnect();window.__snqObs=null}}
function hudStart(c){
  hudStop();SCORES=[];ACTIVE=0;HUDLEFT=c.timer||0;
  if((c.teams||1)<2&&!c.timer)return;
  HUD=el('div','snq-hud');
  var box=el('div','snq-hud-t');
  for(var i=0;i<(c.teams||1);i++){SCORES.push(0);var t=el('span','snq-hud-team'+(i===0?' snq-act':''),(AR?'فريق ':'Team ')+(i+1)+': 0');box.appendChild(t)}
  if(c.timer){var cl=el('span','snq-hud-clock','⏱ '+c.timer);box.appendChild(cl);HUDLEFT=c.timer;
    HUDT=setInterval(function(){HUDLEFT--;cl.textContent='⏱ '+HUDLEFT;if(HUDLEFT<=0){clearInterval(HUDT);HUDT=null;timeUp()}},1000)}
  HUD.appendChild(box);document.body.appendChild(HUD);
  try{window.__snqObs=new MutationObserver(function(muts){
    muts.forEach(function(m){
      Array.prototype.forEach.call(m.addedNodes||[],function(n){
        if(n.nodeType!==1)return;
        var list=n.classList&&n.classList.contains('snq-ok')?[n]:[];
        if(n.querySelectorAll)list=list.concat([].slice.call(n.querySelectorAll('.snq-ok,.snq-no')));
        list.forEach(function(x){if(x.__snq)return;x.__snq=1;award(x.classList.contains('snq-ok'))});
      });
    });
  });window.__snqObs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}catch(e){}
}
function award(ok){
  if(!HUD)return;
  var teams=SCORES.length;
  if(ok)SCORES[ACTIVE]++;else if(teams>1)ACTIVE=(ACTIVE+1)%teams;
  Array.prototype.forEach.call(HUD.querySelectorAll('.snq-hud-team'),function(t,i){t.textContent=(AR?'فريق ':'Team ')+(i+1)+': '+SCORES[i];t.classList.toggle('snq-act',i===ACTIVE)});
}
function timeUp(){
  if(!HUD)return;
  var best=SCORES.slice().sort(function(a,b){return b-a})[0]||0;
  toast(AR?'انتهى الوقت':'Time is up');
  result(best,Math.max(best,1),null);
}
function leaderboard(b){
  var p=ls('snq.pts',{});var box=el('div','snq-pane');box.appendChild(el('h3','snq-h',AR?'لوحة المتصدرين':'Leaderboard'));
  var rows=GAMES.map(function(g){return{n:g.n,v:p[g.id]||0}}).sort(function(a,b){return b.v-a.v});
  rows.forEach(function(r,i){var d=el('div','snq-brow');d.appendChild(el('span','',(i+1)+'. '+r.n));d.appendChild(el('span','snq-chip',r.v+'%'));box.appendChild(d)});
  b.appendChild(box);
}
function badgesPanel(b){
  var bd=ls('snq.badges',{});var box=el('div','snq-pane');box.appendChild(el('h3','snq-h',AR?'أوسمتي':'My badges'));
  var ks=Object.keys(bd);
  if(!ks.length){box.appendChild(el('p','snq-t',AR?'لسه مفيش أوسمة. اخلصي لعبة بنتيجة ٨٠٪ أو أكتر.':'No badges yet. Finish a game at 80% or more.'))}
  ks.forEach(function(k){var g=GAMES.filter(function(x){return x.id===k})[0];var d=el('div','snq-brow');d.appendChild(el('span','','🏅 '+(g?g.n:k)));d.appendChild(el('span','snq-chip',bd[k]));box.appendChild(d)});
  b.appendChild(box);
}
function certificatePanel(b){
  var box=el('div','snq-pane');box.appendChild(el('h3','snq-h',AR?'شهادة':'Certificate'));
  var nm=el('input','snq-in');nm.placeholder=AR?'اسم الطالب':'Student name';box.appendChild(nm);
  var sel=el('select','snq-sel');GAMES.forEach(function(g){var o=el('option','',g.n);o.value=g.id;sel.appendChild(o)});box.appendChild(sel);
  var go=el('button','snq-btn snq-main',AR?'اعملي الشهادة':'Make it');go.type='button';box.appendChild(go);
  var out=el('div','');box.appendChild(out);
  go.onclick=function(){
    var name=(nm.value||'').trim();if(!name){toast(AR?'اكتبي الاسم':'Type a name');return}
    var g=GAMES.filter(function(x){return x.id===sel.value})[0];
    out.innerHTML='';
    var c=el('div','snq-cert');
    c.innerHTML='<div class="snq-cert-in"><div class="snq-cert-t">شهادة إتمام</div><div class="snq-cert-n">'+name.replace(/[<>&]/g,'')+'</div><div class="snq-cert-b">أتمّ لعبة '+g.n+' في عالم ألعاب القرآن</div><div class="snq-cert-d">'+new Date().toLocaleDateString('ar-EG')+'</div></div>';
    out.appendChild(c);
    var pr=el('button','snq-btn',AR?'طباعة':'Print');pr.type='button';pr.onclick=function(){window.print()};out.appendChild(pr);
  };
  b.appendChild(box);
}

/* ---------- the world and its screens ---------- */
var GAMES=[
 {id:'treasure',ic:'treasure',n:AR?'كنز الآيات المفقودة':'The lost-ayah treasure',d:AR?'افتحي الأبواب والصناديق بإكمال الآيات':'Open doors and chests by completing ayat'},
 {id:'tajweed',ic:'tajweed',n:AR?'محقق التجويد':'Tajweed detective',d:AR?'اكتشفي الحكم التجويدي في موضعه':'Find the tajweed rule in place'},
 {id:'race',ic:'horse',n:AR?'سباق فرسان الحفظ':'Memorisation race',d:AR?'كل إجابة صحيحة تقرّب الفارس':'Every right answer moves your knight'},
 {id:'order',ic:'order',n:AR?'رتّب السورة':'Order the surah',d:AR?'رتّبي الآيات ترتيبًا صحيحًا':'Put the ayat back in order'},
 {id:'similar',ic:'similar',n:AR?'تحدي المتشابهات':'Similar ayat',d:AR?'قارني الآيات المتشابهة والفرق بينها':'Compare similar ayat and spot the difference'},
 {id:'wheel',ic:'wheel',n:AR?'عجلة الأحكام':'Rules wheel',d:AR?'العجلة تختار موضوعًا وسؤالًا':'The wheel picks a topic and a question'},
 {id:'listen',ic:'ear',n:AR?'صائد الخطأ في التلاوة':'Recitation error hunt',d:AR?'سماعي التسجيل وحددي الخطأ':'Listen to your recording and mark the error'},
 {id:'who',ic:'letter',n:AR?'من أنا؟ حروف القرآن':'Who am I? Letters',d:AR?'تخميني الحرف من صفاته ومخرجه':'Guess the letter from its traits'},
 {id:'tower',ic:'tower',n:AR?'برج الإتقان':'Tower of mastery',d:AR?'كل مرحلة تبني طابقًا في البرج':'Each stage builds a floor'},
 {id:'memory',ic:'memory',n:AR?'ذاكرة الحفاظ':'Memorisers memory',d:AR?'وصّلي الآية بتكملتها وموضعها':'Match an ayah to its continuation'},
 {id:'expert',ic:'crown',n:AR?'تحدي المعلم الخبير':'Expert teacher',d:AR?'مسابقات متقدمة للمعلمين':'Advanced quizzes for teachers'},
 {id:'journey',ic:'map',n:AR?'رحلة عبر المصحف':'Journey through the mushaf',d:AR?'خريطة محطات وتحديات':'A map of stations and challenges'}
];
var IMPL={};
var cur=null;
function root(){
  if(cur&&document.body.contains(cur))return cur;
  css();
  var o=el('div','snq');o.dir=AR?'rtl':'ltr';
  document.body.appendChild(o);cur=o;return o;
}
function bar(title,onBack){
  var o=root();
  var b=el('div','snq-bar');
  var bk=el('button','snq-btn snq-ghost',T.back);bk.type='button';bk.onclick=onBack||close;
  var h=el('h1','',title);
  var sp=el('div','snq-sp');
  var s=el('button','snq-btn',(SND.on?'🔊 ':'🔇 ')+T.mute);s.type='button';
  s.onclick=function(){SND.on=SND.on?false:true;lsSet('snq.snd',SND.on);s.textContent=(SND.on?'🔊 ':'🔇 ')+T.mute};
  sp.appendChild(s);b.appendChild(bk);b.appendChild(h);b.appendChild(sp);
  o.innerHTML='';o.appendChild(b);var body=el('div','snq-body');o.appendChild(body);return body;
}
function close(){if(cur){cur.remove();cur=null}}
function pts(){return ls('snq.pts',{})}
function totalPts(){var d=pts(),s=0;for(var k in d)s+=d[k]||0;return s}
function maxPts(){return GAMES.length*100}
function addPts(id,got,total){
  var d=pts();var pct=total?Math.round(got/total*100):0;
  if(!d[id]||pct>d[id])d[id]=pct;lsSet('snq.pts',d);
  if(pct>=80){var bd=ls('snq.badges',{});if(!bd[id]){bd[id]=today();lsSet('snq.badges',bd);toast('🏅 '+T.badge+': '+id)}}
  return pct;
}
function world(){
  var b=bar(T.title,function(){close()});
  var hero=el('div','snq-hero');
  hero.appendChild(el('h2','',AR?'عالم الألعاب':'Games world'));
  hero.appendChild(el('p','',AR?'رحلتك نحو إتقان القرآن تبدأ هنا':'Your journey to mastering the Quran starts here'));
  var tot=totalPts(),mx=maxPts();
  var top=el('div','snq-pt');top.appendChild(el('span','',AR?'نقاط الإتقان':'Mastery points'));
  var num=el('span','');num.setAttribute('dir','ltr');num.textContent=tot+' / '+mx;top.appendChild(num);hero.appendChild(top);
  var m=el('div','snq-meter');var i2=el('i','');i2.style.width=Math.min(100,tot/mx*100)+'%';m.appendChild(i2);hero.appendChild(m);
  var nb=Object.keys(ls('snq.badges',{})).length;
  if(nb){var bg=el('div','snq-gate');bg.appendChild(el('span','snq-badge','🏅 '+nb+' '+(AR?'أوسمة':'badges')));hero.appendChild(bg)}
  b.appendChild(hero);
  var p=el('p','snq-t',T.sub);b.appendChild(p);
  var g=el('div','snq-grid');
  GAMES.forEach(function(x){
    var c=el('button','snq-card');c.type='button';
    c.innerHTML=svgIcon(x.ic)+'<b>'+x.n+'</b><small>'+x.d+'</small>';
    c.onclick=function(){openGame(x.id)};
    g.appendChild(c);
  });
  b.appendChild(g);
  var tools=el('div','snq-row');
  [['🏆',AR?'المتصدرين':'Leaderboard',leaderboard],['🏅',AR?'أوسمتي':'Badges',badgesPanel],['📜',AR?'شهادة':'Certificate',certificatePanel]].forEach(function(x){
    var bt=el('button','snq-btn',x[0]+' '+x[1]);bt.type='button';bt.onclick=function(){var bb=bar(x[1],function(){world()});x[2](bb)};tools.appendChild(bt)});
  b.appendChild(tools);
}
function scene(id,g){
  var d=el('div','snq-scene');
  d.innerHTML=svgIcon(g.ic)+'<div class="snq-scene-t"><b>'+g.d+'</b><small>'+(HELP[id]||'')+'</small></div>';
  return d;
}
var HELP=AR?{
 treasure:'اختاري السورة، وكل باب يتفتح بإكمال الآية.',tajweed:'أسئلتك من بنكك: مثال | الحكم.',race:'كل إجابة صحيحة تقدّم فرسك خطوة.',order:'رتّبي الآيات بالضغط عليها بالترتيب.',similar:'الفرق بين آيتين متشابهتين — دوسي على الكلمة.',
 wheel:'العجلة تختار سؤالًا من بنكك.',listen:'سجّلي بصوتك وحددي الكلمة الغلط.',who:'صفة الحرف ومخرجه — خمّني الحرف.',tower:'كل إجابة صحيحة تبني طابقًا.',memory:'اقلبي البطاقات وواصلي الآية بتكملتها.',expert:'٢٠ ثانية للسؤال و٣ أرواح.',journey:'محطات متتالية، كل محطة تفتح اللي بعدها.'
}:{
 treasure:'Pick a surah; each door opens with a completed ayah.',tajweed:'Your own bank: example | rule.',race:'Every right answer moves your knight.',order:'Tap the ayat in the right order.',similar:'Spot the word that differs between two ayat.',
 wheel:'The wheel picks a question from your bank.',listen:'Record your voice and mark the wrong word.',who:'Traits of the letter — guess it.',tower:'Each right answer builds a floor.',memory:'Flip cards and match an ayah to its continuation.',expert:'20 seconds a question, 3 lives.',journey:'Stations in order; each one unlocks the next.'
};
function openGame(id){
  var g=GAMES.filter(function(x){return x.id===id})[0];
  if(!g)return;
  root().setAttribute('data-g',id);
  var b=bar(g.n,function(){root().removeAttribute('data-g');world()});
  b.appendChild(scene(id,g));
  b.appendChild(settingsRow(id));
  try{IMPL[id](b);hudStart(cfgFor(id))}catch(e){b.appendChild(el('p','snq-t','⚠️ '+(e&&e.message||e)))}
}
function result(points,total,again){
  try{var gid=(cur&&cur.getAttribute('data-g'))||'';if(gid)addPts(gid,points,total)}catch(e){}
  var pts=points;
  var w=el('div','snq-win');var c=el('div','snq-winc');
  c.appendChild(el('h2','',pts>=total*0.6?T.win:T.lose));
  c.appendChild(el('div','snq-big',pts+' / '+total));
  c.appendChild(el('div','snq-t',T.points));
  var r=el('div','snq-row');
  var a=el('button','snq-btn snq-main',T.again);a.type='button';a.onclick=function(){w.remove();if(again)again()};
  var x=el('button','snq-btn',T.close);x.type='button';x.onclick=function(){w.remove()};
  r.appendChild(a);r.appendChild(x);c.appendChild(r);w.appendChild(c);document.body.appendChild(w);
  if(pts>=total*0.6)sndWin();else sndNo();
  for(var i=0;i<14;i++){var s=el('div','snq-star','✦');s.style.left=(8+Math.random()*84)+'%';s.style.top='-10px';s.style.color=i%2?'#f0d97a':'#d4af37';document.body.appendChild(s);setTimeout(function(e){return function(){e.remove()}}(s),1800)}
}
/* shared setup pieces */
function surahPick(onGo,opts){
  opts=opts||{};
  var p=el('div','snq-pane');
  p.appendChild(el('h3','snq-h',T.pickSurah));
  var sel=el('select','snq-sel');
  QIDX.forEach(function(s){var o=el('option','',s.n+'. '+s.name);o.value=s.n;sel.appendChild(o)});
  p.appendChild(sel);
  var row=el('div','snq-row');
  var from=el('input','snq-in');from.type='number';from.min=1;from.placeholder=T.from;from.value=1;
  var to=el('input','snq-in');to.type='number';to.placeholder=T.to;
  row.appendChild(from);row.appendChild(to);p.appendChild(row);
  var hint=el('p','snq-t','');
  var go=el('button','snq-btn snq-main',T.start);go.type='button';
  go.onclick=function(){
    var n=parseInt(sel.value,10);var s=QIDX[n-1];
    var a=Math.max(1,parseInt(from.value,10)||1);var z=Math.min(s.v,parseInt(to.value,10)||s.v);
    if(z<a){toast(T.need);return}
    go.disabled=true;hint.textContent=T.loading;
    getSurah(n).then(function(ayat){
      go.disabled=false;
      if(ayat&&ayat.bad){hint.textContent=T.badSource;return}
      if(!ayat){hint.textContent=T.offNoCache;return}
      hint.textContent='';
      onGo({n:n,name:s.name,from:a,to:z,ayat:ayat});
    });
  };
  p.appendChild(go);p.appendChild(hint);
  if(opts.wholeOnly){from.value=1;to.value=QIDX[0].v}
  return p;
}

/* ---------- small shared helpers for games ---------- */
function bank(key,seed){var v=ls(key,null);if(!v||!v.length){v=seed||[];lsSet(key,v)}return v}
function bankUI(p,key,ph,onChange){
  var arr=bank(key);
  var box=el('div','');var ta=el('textarea','snq-ta');ta.placeholder=ph;ta.value=arr.join('\n');
  var row=el('div','snq-row');var sv=el('button','snq-btn',T.saved);sv.type='button';
  sv.onclick=function(){var lines=ta.value.split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);lsSet(key,lines);toast(T.saved);if(onChange)onChange(lines)};
  row.appendChild(sv);box.appendChild(ta);box.appendChild(row);p.appendChild(box);return {ta:ta,save:sv,arr:function(){return ta.value.split(/\n+/).map(function(x){return x.trim()}).filter(Boolean)}};
}
function scoreBar(p){var d=el('div','snq-row');var s=el('span','snq-chip',T.score+': 0');var t=el('span','snq-chip',T.time+': 0');d.appendChild(s);d.appendChild(t);p.appendChild(d);return{el:d,set:function(a,b){s.textContent=T.score+': '+a;if(b!=null)t.textContent=T.time+': '+b}}}
function pickOptions(correct,pool,n){
  var out=[correct];var p=shuffle(pool.filter(function(x){return x!==correct}));
  for(var i=0;i<p.length&&out.length<n;i++)out.push(p[i]);
  return shuffle(out);
}
/* ---------- 4) رتّب السورة ---------- */
IMPL.order=function(b){
  var stage=el('div','');
  var setup=el('div','');
  var pick=surahPick(function(d){
    if(d.to-d.from+1>8){d.to=d.from+7;toast(AR?'أول ٨ آيات بس عشان اللعبة':'First 8 ayat only')}
    var items=[];for(var i=d.from;i<=d.to;i++)items.push({t:d.ayat[i-1],i:i});
    startGame(d,items);
  });
  setup.appendChild(pick);b.appendChild(setup);b.appendChild(stage);
  function startGame(d,items){
    setup.hidden=true;
    var cards=shuffle(items),picked=[],checked=false;
    var head=el('h3','snq-h',d.name+' · '+T.pick);stage.appendChild(head);
    var bar=scoreBar(stage);
    function draw(){
      stage.innerHTML='';stage.appendChild(head);stage.appendChild(bar.el);
      cards.forEach(function(c){
        var btn=el('button','snq-card2'+(picked.indexOf(c.i)>=0?' snq-sel':''),c.t);btn.type='button';
        if(checked)btn.classList.add(picked.indexOf(c.i)===c.i-1?'snq-ok':'snq-no');
        btn.onclick=function(){if(checked)return;var k=picked.indexOf(c.i);if(k>=0)picked.splice(k,1);else picked.push(c.i);draw()};
        stage.appendChild(btn);
      });
      if(picked.length)stage.appendChild(el('p','snq-t',picked.map(function(i){return i}).join(' ، ')));
      var r=el('div','snq-row');var ck=el('button','snq-btn snq-main',T.check);ck.type='button';var fx=el('button','snq-btn',T.show);fx.type='button';
      ck.onclick=function(){checked=true;var ok=0;cards.forEach(function(c){if(picked.indexOf(c.i)===c.i-1)ok++});sndOk();draw();setTimeout(function(){result(ok,cards.length,function(){world();openGame('order')})},700)};
      fx.onclick=function(){picked=items.map(function(x){return x.i});checked=true;draw()};
      r.appendChild(ck);r.appendChild(fx);stage.appendChild(r);
    }
    draw();
  }
};
/* ---------- 10) ذاكرة الحفاظ ---------- */
IMPL.memory=function(b){
  var stage=el('div','');b.appendChild(stage);
  var pick=surahPick(function(d){
    var n=Math.min(4,d.to-d.from+1);var pairs=[];
    for(var i=0;i<n;i++){var t=d.ayat[d.from-1+i];var w=t.split(/\s+/);var h=Math.max(1,Math.ceil(w.length/2));
      pairs.push({a:w.slice(0,h).join(' '),b:w.slice(h).join(' ')||t})}
    play(pairs,d);
  },{wholeOnly:false});
  b.insertBefore(pick,stage);
  function play(pairs,d){
    pick.hidden=true;
    var deck=[];pairs.forEach(function(p,i){deck.push({k:i,t:p.a});deck.push({k:i,t:p.b})});
    deck=shuffle(deck);
    var open=[],done={},moves=0,lock=false;
    stage.innerHTML='';stage.appendChild(el('h3','snq-h',d.name));
    var grid=el('div','snq-grid');stage.appendChild(grid);
    var info=el('p','snq-t','');stage.appendChild(info);
    function draw(){
      grid.innerHTML='';
      deck.forEach(function(c,i){
        var shown=open.indexOf(i)>=0||done[c.k];
        var btn=el('button','snq-card2'+(shown?' snq-sel':''),shown?c.t:'✦');btn.type='button';
        btn.onclick=function(){
          if(lock||shown)return;
          open.push(i);beep([520],0.12);draw();
          if(open.length===2){
            moves++;info.textContent='الحركات: '+moves;
            var x=deck[open[0]],y=deck[open[1]];
            if(x.k===y.k){done[x.k]=1;open=[];sndOk();draw();if(Object.keys(done).length===pairs.length){setTimeout(function(){result(pairs.length,pairs.length+moves,function(){world();openGame('memory')})},500)}}
            else{lock=true;setTimeout(function(){open=[];lock=false;draw()},800)}
          }
        };
        grid.appendChild(btn);
      });
    }
    draw();
  }
};
/* ---------- 6) عجلة الأحكام ---------- */
IMPL.wheel=function(b){
  var p=el('div','snq-pane');p.appendChild(el('h3','snq-h',T.yourQ));
  p.appendChild(el('p','snq-t',AR?'كل سؤال في سطر: السؤال | الإجابة':'One question per line: question | answer'));
  bankUI(p,'snq.bank.wheel','من أمثلة المد الطبيعي؟ | المد الطبيعي',null);
  var go=el('button','snq-btn snq-main',T.start);go.type='button';p.appendChild(go);
  var stage=el('div','');b.appendChild(p);b.appendChild(stage);
  go.onclick=function(){
    var qs=bank('snq.bank.wheel').map(function(l){var i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(x){return x[0]});
    if(!qs.length){toast(T.need2);return}
    p.hidden=true;play(qs);
  };
  function play(qs){
    var ix=0,score=0;var wheel=el('div','snq-q','🎡');var qbox=el('div','snq-q','');var opts=el('div','');
    stage.innerHTML='';stage.appendChild(wheel);stage.appendChild(qbox);stage.appendChild(opts);
    var sp=el('button','snq-btn snq-main',T.pick);sp.type='button';stage.insertBefore(sp,stage.firstChild);
    sp.onclick=function(){
      var n=0;var iv=setInterval(function(){wheel.textContent='🎡 '+(ix+1)+' / '+qs.length;n++;if(n>10){clearInterval(iv);ask()}},80);
    };
    function ask(){
      sp.hidden=true;var q=qs[ix];qbox.textContent=q[0];opts.innerHTML='';
      var right=q[1];var pool=qs.map(function(x){return x[1]}).filter(function(x){return x&&x!==right});
      var list=pickOptions(right,pool,3);
      list.forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){
          if(o===right){score++;bt.classList.add('snq-ok');sndOk()}else{bt.classList.add('snq-no');sndNo()}
          Array.prototype.forEach.call(opts.children,function(c){c.disabled=true});
          setTimeout(function(){ix++;if(ix>=qs.length){result(score,qs.length,function(){world();openGame('wheel')})}else{sp.hidden=false;sp.textContent=T.next;wheel.textContent='🎡';qbox.textContent='';opts.innerHTML='';sp.onclick=function(){sp.hidden=true;ask()}}},700);
        };
        opts.appendChild(bt);
      });
    }
  }
};
/* ---------- 8) من أنا؟ ---------- */
IMPL.who=function(b){
  var p=el('div','snq-pane');p.appendChild(el('h3','snq-h',T.yourQ));
  p.appendChild(el('p','snq-t',AR?'كل سطر: الحرف | صفته ومخرجه':'One per line: letter | its traits'));
  bankUI(p,'snq.bank.who','ن | طرف اللسان مع أصول الثنايا، غنة مقدار حركتين',null);
  var go=el('button','snq-btn snq-main',T.start);go.type='button';p.appendChild(go);
  var stage=el('div','');b.appendChild(p);b.appendChild(stage);
  go.onclick=function(){
    var items=bank('snq.bank.who').map(function(l){var i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(x){return x[0]});
    if(items.length<2){toast(T.need2);return}
    p.hidden=true;var ix=0,score=0;
    function ask(){
      stage.innerHTML='';
      if(ix>=items.length){result(score,items.length,function(){world();openGame('who')});return}
      var it=items[ix];
      stage.appendChild(el('p','snq-t',T.q+' '+(ix+1)+' / '+items.length));
      var q=el('div','snq-q',it[1]);stage.appendChild(q);
      var pool=items.map(function(x){return x[0]});
      pickOptions(it[0],pool,4).forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){if(o===it[0]){score++;bt.classList.add('snq-ok');sndOk()}else{bt.classList.add('snq-no');sndNo()}
          Array.prototype.forEach.call(stage.querySelectorAll('.snq-card2'),function(c){c.disabled=true});
          setTimeout(function(){ix++;ask()},650)};
        stage.appendChild(bt);
      });
    }
    ask();
  };
};
/* ---------- 2) محقق التجويد ---------- */
IMPL.tajweed=function(b){
  var p=el('div','snq-pane');p.appendChild(el('h3','snq-h',T.yourQ));
  p.appendChild(el('p','snq-t',AR?'كل سطر: الكلمة أو المثال | الحكم':'One per line: example | rule'));
  bankUI(p,'snq.bank.taj','مِنْ نِعْمَةٍ | إخفاء',null);
  var go=el('button','snq-btn snq-main',T.start);go.type='button';p.appendChild(go);
  var stage=el('div','');b.appendChild(p);b.appendChild(stage);
  go.onclick=function(){
    var items=bank('snq.bank.taj').map(function(l){var i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(x){return x[0]&&x[1]});
    if(items.length<2){toast(T.need2);return}
    p.hidden=true;var ix=0,score=0;
    function ask(){
      stage.innerHTML='';
      if(ix>=items.length){result(score,items.length,function(){world();openGame('tajweed')});return}
      var it=items[ix];
      stage.appendChild(el('p','snq-t',T.q+' '+(ix+1)+' / '+items.length));
      stage.appendChild(el('div','snq-q',it[0]));
      var rules=items.map(function(x){return x[1]});
      pickOptions(it[1],rules,4).forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){if(o===it[1]){score++;bt.classList.add('snq-ok');sndOk()}else{bt.classList.add('snq-no');sndNo()}
          Array.prototype.forEach.call(stage.querySelectorAll('.snq-card2'),function(c){c.disabled=true});
          setTimeout(function(){ix++;ask()},650)};
        stage.appendChild(bt);
      });
    }
    ask();
  };
};

/* ---------- shared: build completion questions from ayat ---------- */
function chunk(t,parts){
  var w=t.split(/\s+/);var n=Math.max(1,Math.round(w.length/parts));var out=[];
  for(var i=0;i<w.length;i+=n)out.push(w.slice(i,i+n).join(' '));
  return out;
}
function makeQuestions(ayat,from,to,max){
  var lv=(window.SNQ&&SNQ.cfg?SNQ.cfg.level:CFG.level)||'mid';
  if(max)max=lv==='hard'?max+2:(lv==='easy'?Math.max(3,max-1):max);
  var items=[];
  for(var i=from;i<=to;i++)items.push(ayat[i-1]);
  items=shuffle(items).slice(0,max||6);
  var pool=[];
  items.forEach(function(t){var c=chunk(t,3);if(c.length>1)pool.push(c[1])});
  return items.map(function(t){
    var c=chunk(t,3);
    if(c.length<2)return null;
    var mid=c[1];var head=c[0];var tail=c.slice(2).join(' ');
    return {head:head,tail:tail,right:mid,options:pickOptions(mid,pool,3)};
  }).filter(Boolean);
}
/* ---------- 1) كنز الآيات المفقودة ---------- */
IMPL.treasure=function(b){
  var stage=el('div','');var pick=surahPick(function(d){
    var qs=makeQuestions(d.ayat,d.from,d.to,5);
    if(qs.length<2){toast(T.need2);return}
    pick.hidden=true;play(qs);
  });b.appendChild(pick);b.appendChild(stage);
  function play(qs){
    var ix=0,score=0;
    function ask(){
      stage.innerHTML='';
      if(ix>=qs.length){
        stage.appendChild(el('h3','snq-h',AR?'🎉 الباب الكبير اتفتح!':'🎉 The big door opened!'));
        result(score,qs.length,function(){world();openGame('treasure')});return;
      }
      var q=qs[ix];
      var doors=el('div','snq-row');
      for(var i=0;i<qs.length;i++){var d=el('span','snq-chip'+(i<ix?' snq-on':''),i<ix?'🚪':'🔒');doors.appendChild(d)}
      stage.appendChild(doors);
      stage.appendChild(el('p','snq-t',AR?'أكملي الآية عشان الباب يتفتح':'Complete the ayah to open the door'));
      var qb=el('div','snq-q');qb.appendChild(document.createTextNode(q.head+' '));
      qb.appendChild(el('span','snq-hid','•••'));
      qb.appendChild(document.createTextNode(' '+q.tail));stage.appendChild(qb);
      q.options.forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){
          if(o===q.right){score++;bt.classList.add('snq-ok');sndOk();ix++;setTimeout(ask,600)}
          else{bt.classList.add('snq-no');sndNo()}
        };
        stage.appendChild(bt);
      });
    }
    ask();
  }
};
/* ---------- 3) سباق فرسان الحفظ ---------- */
IMPL.race=function(b){
  var stage=el('div','');var pick=surahPick(function(d){
    var qs=makeQuestions(d.ayat,d.from,d.to,8);
    if(qs.length<2){toast(T.need2);return}
    pick.hidden=true;play(qs);
  });b.appendChild(pick);b.appendChild(stage);
  function play(qs){
    var ix=0,me=0,them=0;var goal=6;
    function track(){
      var t=el('div','');
      [['🏇',me,T.team+' 1'],['🐎',them,T.team+' 2']].forEach(function(row){
        t.appendChild(el('p','snq-t',row[2]));
        var m=el('div','snq-meter');var i2=el('i','');i2.style.width=Math.min(100,row[1]/goal*100)+'%';m.appendChild(i2);t.appendChild(m);
      });
      return t;
    }
    function ask(){
      stage.innerHTML='';
      if(me>=goal||them>=goal||ix>=qs.length){
        stage.appendChild(track());
        result(me,goal,function(){world();openGame('race')});return;
      }
      var q=qs[ix];
      stage.appendChild(track());
      var qb=el('div','snq-q');qb.appendChild(document.createTextNode(q.head+' '));
      qb.appendChild(el('span','snq-hid','•••'));qb.appendChild(document.createTextNode(' '+q.tail));stage.appendChild(qb);
      q.options.forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){
          Array.prototype.forEach.call(stage.querySelectorAll('.snq-card2'),function(c){c.disabled=true});
          if(o===q.right){me++;bt.classList.add('snq-ok');sndOk()}else{them++;bt.classList.add('snq-no');sndNo()}
          ix++;setTimeout(ask,600);
        };
        stage.appendChild(bt);
      });
    }
    ask();
  }
};
/* ---------- 5) تحدي المتشابهات ---------- */
IMPL.similar=function(b){
  var stage=el('div','');var pick=surahPick(function(d){
    if(d.to-d.from<1){toast(T.need2);return}
    pick.hidden=true;play(d);
  });b.appendChild(pick);b.appendChild(stage);
  function play(d){
    var pairs=[];
    for(var i=d.from;i<d.to;i++){
      var a=d.ayat[i-1],b2=d.ayat[i];
      var wa=a.split(/\s+/),wb=b2.split(/\s+/);
      var idx=-1;
      for(var k=0;k<Math.min(wa.length,wb.length);k++){if(norm(wa[k])!==norm(wb[k])){idx=k;break}}
      if(idx>=0)pairs.push({a:a,b:b2,idx:idx,other:wa[idx]});
    }
    if(!pairs.length){toast(AR?'الآيات دي متطابقة، جرّبي مدى تاني':'These ayat are identical, try another range');return}
    pairs=shuffle(pairs).slice(0,5);
    var ix=0,score=0;
    function ask(){
      stage.innerHTML='';
      if(ix>=pairs.length){result(score,pairs.length,function(){world();openGame('similar')});return}
      var p=pairs[ix];
      stage.appendChild(el('p','snq-t',AR?'دوسي على الكلمة المختلفة في الآية التانية':'Tap the word that differs in the second ayah'));
      stage.appendChild(el('div','snq-q',p.a));
      var box=el('div','snq-q');var words=p.b.split(/\s+/);
      words.forEach(function(w,i){
        var bt=el('button','snq-chip',w);bt.type='button';bt.style.margin='3px';
        bt.onclick=function(){
          if(i===p.idx){score++;bt.classList.add('snq-on');sndOk()}else{bt.classList.add('snq-no');sndNo()}
          Array.prototype.forEach.call(box.querySelectorAll('button'),function(c){c.disabled=true});
          setTimeout(function(){ix++;ask()},700);
        };
        box.appendChild(bt);
      });
      stage.appendChild(box);
      var r=el('div','snq-row');var sh=el('button','snq-btn',T.show);sh.type='button';
      sh.onclick=function(){box.children[p.idx]&&box.children[p.idx].classList.add('snq-on');Array.prototype.forEach.call(box.querySelectorAll('button'),function(c){c.disabled=true});setTimeout(function(){ix++;ask()},700)};
      r.appendChild(sh);stage.appendChild(r);
    }
    ask();
  }
};
/* ---------- 9) برج الإتقان ---------- */
IMPL.tower=function(b){
  var stage=el('div','');var pick=surahPick(function(d){
    var qs=makeQuestions(d.ayat,d.from,d.to,8);
    if(qs.length<2){toast(T.need2);return}
    pick.hidden=true;play(qs);
  });b.appendChild(pick);b.appendChild(stage);
  function play(qs){
    var ix=0,floors=0,lives=3;
    function tower(){
      var t=el('div','');
      for(var i=0;i<qs.length;i++){
        var row=el('div','snq-meter');var f=el('i','');f.style.width=(i<floors?100:0)+'%';row.appendChild(f);t.appendChild(row);
      }
      t.appendChild(el('p','snq-t','❤️'.repeat(Math.max(0,lives))));
      return t;
    }
    function ask(){
      stage.innerHTML='';
      if(lives<=0||ix>=qs.length||floors>=qs.length){
        result(floors,qs.length,function(){world();openGame('tower')});return;
      }
      var q=qs[ix];
      stage.appendChild(tower());
      var qb=el('div','snq-q');qb.appendChild(document.createTextNode(q.head+' '));
      qb.appendChild(el('span','snq-hid','•••'));qb.appendChild(document.createTextNode(' '+q.tail));stage.appendChild(qb);
      q.options.forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){
          Array.prototype.forEach.call(stage.querySelectorAll('.snq-card2'),function(c){c.disabled=true});
          if(o===q.right){floors++;bt.classList.add('snq-ok');sndOk()}else{lives--;bt.classList.add('snq-no');sndNo()}
          ix++;setTimeout(ask,600);
        };
        stage.appendChild(bt);
      });
    }
    ask();
  }
};

/* ---------- 11) تحدي المعلم الخبير ---------- */
IMPL.expert=function(b){
  var p=el('div','snq-pane');p.appendChild(el('h3','snq-h',T.yourQ));
  p.appendChild(el('p','snq-t',AR?'كل سطر: السؤال | الإجابة. ٢٠ ثانية لكل سؤال و٣ أرواح.':'One per line: question | answer. 20 seconds each, 3 lives.'));
  bankUI(p,'snq.bank.expert','ما الحكم في النون الساكنة قبل الباء؟ | إقلاب',null);
  var go=el('button','snq-btn snq-main',T.start);go.type='button';p.appendChild(go);
  var stage=el('div','');b.appendChild(p);b.appendChild(stage);
  go.onclick=function(){
    var qs=bank('snq.bank.expert').map(function(l){var i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(function(x){return x[0]&&x[1]});
    if(qs.length<2){toast(T.need2);return}
    p.hidden=true;qs=shuffle(qs);var ix=0,score=0,lives=3,timer=null;
    function ask(){
      stage.innerHTML='';
      if(lives<=0||ix>=qs.length){if(timer)clearInterval(timer);saveScore(score);result(score,qs.length,function(){world();openGame('expert')});return}
      var it=qs[ix];var left=20;
      var head=el('div','snq-row');head.appendChild(el('span','snq-chip',T.q+' '+(ix+1)+'/'+qs.length));var clock=el('span','snq-chip','⏱ '+left);head.appendChild(clock);head.appendChild(el('span','snq-chip','❤️'.repeat(Math.max(0,lives))));
      stage.appendChild(head);
      stage.appendChild(el('div','snq-q',it[0]));
      var pool=qs.map(function(x){return x[1]});
      var done=false;
      function next(){if(done)return;done=true;if(timer)clearInterval(timer);ix++;setTimeout(ask,500)}
      pickOptions(it[1],pool,4).forEach(function(o){
        var bt=el('button','snq-card2',o);bt.type='button';
        bt.onclick=function(){if(done)return;if(o===it[1]){score++;bt.classList.add('snq-ok');sndOk()}else{lives--;bt.classList.add('snq-no');sndNo()}next()};
        stage.appendChild(bt);
      });
      if(timer)clearInterval(timer);
      timer=setInterval(function(){left--;clock.textContent='⏱ '+left;if(left<=0){lives--;sndNo();next()}},1000);
    }
    ask();
  };
};
function saveScore(points){
  var s=ls('snq.scores',[]);s.push({p:points,d:today()});s.sort(function(a,b){return b.p-a.p});s=s.slice(0,10);lsSet('snq.scores',s);
}
/* ---------- 7) صائد الخطأ في التلاوة ---------- */
IMPL.listen=function(b){
  var stage=el('div','');
  var pick=surahPick(function(d){
    var items=[];for(var i=d.from;i<=d.to;i++)items.push({t:d.ayat[i-1],n:i});
    setup(d,items);
  });b.appendChild(pick);b.appendChild(stage);
  function setup(d,items){
    pick.hidden=true;stage.innerHTML='';
    stage.appendChild(el('h3','snq-h',AR?'اختاري الآية والكلمة اللي هتتقال غلط':'Pick the ayah and the word that will be said wrong'));
    var sel=el('select','snq-sel');items.forEach(function(x){var o=el('option','',d.name+' · '+T.from+' '+x.n);o.value=x.n;sel.appendChild(o)});
    stage.appendChild(sel);
    var box=el('div','snq-q');stage.appendChild(box);
    var key=null;
    function words(){var it=items.filter(function(x){return x.n==sel.value})[0]||items[0];box.innerHTML='';
      it.t.split(/\s+/).forEach(function(w,i){
        var bt=el('button','snq-chip'+(key===i?' snq-on':''),w);bt.type='button';bt.style.margin='3px';
        bt.onclick=function(){key=i;words()};box.appendChild(bt);
      });}
    sel.onchange=function(){key=null;words()};words();
    stage.appendChild(el('p','snq-t',AR?'ملف التسجيل من جهازك (اختياري). الصوت بيتشغل من غير ما يترفع لأي مكان.':'A recording from your device (optional). It plays locally and is never uploaded.'));
    var f=el('input','snq-in');f.type='file';f.accept='audio/*';stage.appendChild(f);
    var go=el('button','snq-btn snq-main',T.start);go.type='button';stage.appendChild(go);
    go.onclick=function(){
      if(key==null){toast(AR?'دوسي على الكلمة اللي فيها الخطأ':'Tap the word with the error');return}
      var it=items.filter(function(x){return x.n==sel.value})[0]||items[0];
      play(d,it,key,f.files&&f.files[0]);
    };
  }
  function play(d,it,key,file){
    stage.innerHTML='';var url=file?URL.createObjectURL(file):null;
    stage.appendChild(el('h3','snq-h',d.name+' · '+it.n));
    if(url){var a=el('audio','');a.controls=true;a.src=url;stage.appendChild(a)}
    else stage.appendChild(el('p','snq-t',AR?'مفيش تسجيل، هنقرا الآية بصوتنا.':'No recording; read the ayah aloud.'));
    stage.appendChild(el('p','snq-t',AR?'دوسي على الكلمة اللي اتقالت غلط':'Tap the word that was said wrong'));
    var box=el('div','snq-q');stage.appendChild(box);
    it.t.split(/\s+/).forEach(function(w,i){
      var bt=el('button','snq-chip',w);bt.type='button';bt.style.margin='3px';
      bt.onclick=function(){
        Array.prototype.forEach.call(box.querySelectorAll('button'),function(c){c.disabled=true});
        if(i===key){bt.classList.add('snq-on');sndOk();result(1,1,function(){world();openGame('listen')})}
        else{bt.classList.add('snq-no');sndNo();box.children[key]&&box.children[key].classList.add('snq-on');result(0,1,function(){world();openGame('listen')})}
      };
      box.appendChild(bt);
    });
  }
};
/* ---------- 12) رحلة عبر المصحف ---------- */
IMPL.journey=function(b){
  var stations=[114,113,112,111,110,109];
  var done=ls('snq.journey',{});
  var stage=el('div','');b.appendChild(stage);
  function map(){
    stage.innerHTML='';
    stage.appendChild(el('h3','snq-h',AR?'خريطة الرحلة':'Journey map'));
    stations.forEach(function(n,i){
      var s=QIDX[n-1];var open=i===0||done[stations[i-1]];
      var row=el('div','snq-card2'+(done[n]?' snq-ok':''),'');
      row.appendChild(el('b','',(i+1)+'. '+s.name+' '));
      row.appendChild(el('small','',done[n]?'✅':(open?'▶':'🔒')));
      if(open&&!done[n]){row.onclick=function(){start(n)}}else{row.style.opacity=done[n]?1:.55}
      stage.appendChild(row);
    });
    var r=el('div','snq-row');var rs=el('button','snq-btn',AR?'ابدأي الرحلة من جديد':'Restart journey');rs.type='button';
    rs.onclick=function(){done={};lsSet('snq.journey',done);map()};r.appendChild(rs);stage.appendChild(r);
  }
  function start(n){
    var s=QIDX[n-1];
    stage.innerHTML='';stage.appendChild(el('p','snq-t',T.loading));
    getSurah(n).then(function(ayat){
      if(ayat&&ayat.bad){stage.innerHTML='';stage.appendChild(el('p','snq-t',T.badSource));return}
      if(!ayat){stage.innerHTML='';stage.appendChild(el('p','snq-t',T.offNoCache));return}
      var qs=makeQuestions(ayat,1,s.v,3);var ix=0,score=0;
      function ask(){
        stage.innerHTML='';
        if(ix>=qs.length){done[n]=true;lsSet('snq.journey',done);result(score,qs.length,map);return}
        stage.appendChild(el('p','snq-t',s.name+' · '+T.q+' '+(ix+1)+'/'+qs.length));
        var q=qs[ix];var qb=el('div','snq-q');qb.appendChild(document.createTextNode(q.head+' '));qb.appendChild(el('span','snq-hid','•••'));qb.appendChild(document.createTextNode(' '+q.tail));stage.appendChild(qb);
        q.options.forEach(function(o){var bt=el('button','snq-card2',o);bt.type='button';
          bt.onclick=function(){Array.prototype.forEach.call(stage.querySelectorAll('.snq-card2'),function(c){c.disabled=true});
            if(o===q.right){score++;bt.classList.add('snq-ok');sndOk()}else{bt.classList.add('snq-no');sndNo()}
            ix++;setTimeout(ask,600)};stage.appendChild(bt)});
      }
      ask();
    });
  }
  map();
};

/* ---------- export ---------- */
window.SNQ={world:world,close:close,open:openGame,data:{surah:getSurah,index:QIDX},snd:SND,result:result,cfg:CFG};
})();
