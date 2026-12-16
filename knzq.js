/* KNZQ — مكتبة مشتركة: أسماء السور، تحميل الآيات، البسملة، أرقام عربية */
window.KNZQ=(function(){
var AYAT={};
var FB112=["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ","ٱللَّهُ ٱلصَّمَدُ","لَمْ يَلِدْ وَلَمْ يُولَدْ","وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ"];
var SURAH_NAMES={1:"سورة ٱلفاتحة",2:"سورة البقرة",3:"سورة ال عمران",4:"سورة النساء",5:"سورة المائـدة",6:"سورة الأنعام",7:"سورة الأعراف",8:"سورة الأنفال",9:"سورة التوبة",10:"سورة يونس",11:"سورة هود",12:"سورة يوسف",13:"سورة الرعد",14:"سورة إبراهيم",15:"سورة الحجر",16:"سورة النحل",17:"سورة الإسراء",18:"سورة الكهف",19:"سورة مريم",20:"سورة طه",21:"سورة الأنبياء",22:"سورة الحج",23:"سورة المؤمنون",24:"سورة النور",25:"سورة الفرقان",26:"سورة الشعراء",27:"سورة النمل",28:"سورة القصص",29:"سورة العنكبوت",30:"سورة الروم",31:"سورة لقمان",32:"سورة السجدة",33:"سورة الأحزاب",34:"سورة سبإ",35:"سورة فاطر",36:"سورة يس",37:"سورة الصافات",38:"سورة ص",39:"سورة الزمر",40:"سورة غافر",41:"سورة فصلت",42:"سورة الشورى",43:"سورة الزخرف",44:"سورة الدخان",45:"سورة الجاثية",46:"سورة الأحقاف",47:"سورة محمد",48:"سورة الفتح",49:"سورة الحجرات",50:"سورة ق",51:"سورة الذاريات",52:"سورة الطور",53:"سورة النجم",54:"سورة القمر",55:"سورة الرحمن",56:"سورة الواقعة",57:"سورة الحديد",58:"سورة المجادلة",59:"سورة الحشر",60:"سورة الممتحنة",61:"سورة الصف",62:"سورة الجمعة",63:"سورة المنافقون",64:"سورة التغابن",65:"سورة الطلاق",66:"سورة التحريم",67:"سورة الملك",68:"سورة القلم",69:"سورة الحاقة",70:"سورة المعارج",71:"سورة نوح",72:"سورة الجن",73:"سورة المزمل",74:"سورة المدثر",75:"سورة القيامة",76:"سورة الإنسان",77:"سورة المرسلات",78:"سورة النبإ",79:"سورة النازعات",80:"سورة عبس",81:"سورة التكوير",82:"سورة الانفطار",83:"سورة المطففين",84:"سورة الانشقاق",85:"سورة البروج",86:"سورة الطارق",87:"سورة الأعلى",88:"سورة الغاشية",89:"سورة الفجر",90:"سورة البلد",91:"سورة الشمس",92:"سورة الليل",93:"سورة الضحى",94:"سورة الشرح",95:"سورة التين",96:"سورة العلق",97:"سورة القدر",98:"سورة البينة",99:"سورة الزلزلة",100:"سورة العاديات",101:"سورة القارعة",102:"سورة التكاثر",103:"سورة العصر",104:"سورة الهمزة",105:"سورة الفيل",106:"سورة قريش",107:"سورة الماعون",108:"سورة الكوثر",109:"سورة الكافرون",110:"سورة النصر",111:"سورة المسد",112:"سورة الإخلاص",113:"سورة الفلق",114:"سورة الناس"};
var _D_RE=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/,_D_G=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
var _BASM='بسم الله الرحمن الرحيم';
var BASM_TXT='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

function _normAr(s){return String(s).replace(_D_G,'').replace(/\u0671/g,'ا').replace(/\s+/g,' ')}

function splitBasmala(t){
  if(!t)return null;
  if(_normAr(t).slice(0,_BASM.length)!==_BASM)return null;
  var need=_BASM.replace(/ /g,'').length,n=0,i=0;
  for(;i<t.length;i++){var ch=t.charAt(i);if(_D_RE.test(ch)||ch===' ')continue;n++;if(n>=need)break}
  var j=i+1;while(j<t.length&&_D_RE.test(t.charAt(j)))j++;
  var rest=t.slice(j).replace(/^\s+/,'');
  return rest?{bsm:t.slice(0,j),rest:rest}:null;
}

function _esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

function setVerse(el,text){
  if(!el)return;
  var sp=splitBasmala(text);
  if(sp){el.innerHTML='<span class="bsm">'+_esc(sp.bsm)+'</span><span class="v">'+_esc(sp.rest)+'</span>'}
  else{el.textContent=text}
}

function ayahBody(text,surahNo,ayahNo){
  var t=String(text||'');
  var sp=splitBasmala(t);
  /* the basmala is not an ayah of the surah, so it never sits inside an ayah block:
     it is shown once, on its own fixed line at the top of the cave. In الفاتحة it IS ayah 1. */
  if(Number(ayahNo)===1&&String(surahNo)!=='1'&&sp)return {header:null,body:sp.rest};
  return {header:null,body:t};
}

function hasBasmala(no){no=String(no);return no!=='1'&&no!=='9'}

function arNum(n){var d='٠١٢٣٤٥٦٧٨٩',out='';String(n).split('').forEach(function(c){out+=d[+c]||c});return out}

function cleanWord(w){return String(w).replace(/[\u06D6-\u06ED\u0610-\u061A\u064B-\u065F\u0670]/g,'')}

function wordsOf(text){return String(text).split(/\s+/).filter(function(w){return w&&cleanWord(w).length>0})}

function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

function shortName(s){return String(s).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,'')}

function surahFile(k){return 'quran/'+('00'+k).slice(-3)+'.json'}

function ensureSurah(k){
  if(AYAT[k]&&AYAT[k].length)return Promise.resolve(AYAT[k]);
  var tries=0;
  function timed(p){return new Promise(function(res,rej){var done=false;
    var tm=setTimeout(function(){if(!done){done=true;rej(new Error('timeout'))}},7000);
    p.then(function(v){if(done)return;done=true;clearTimeout(tm);res(v)},function(e){if(done)return;done=true;clearTimeout(tm);rej(e)})})}
  function attempt(){tries++;return timed(fetch(surahFile(k),{cache:'force-cache'}).then(function(r){
    if(!r.ok)throw new Error('surah '+r.status);return r.json();
  }).then(function(j){if(!j||!j.ayat||!j.ayat.length)throw new Error('empty');AYAT[k]=j.ayat;return j.ayat}))}
  function retry(err){if(tries<3)return new Promise(function(res){setTimeout(res,300*tries)}).then(attempt).catch(retry);throw err}
  return attempt().catch(retry).catch(function(e){if(String(k)==='112'&&FB112.length){AYAT[k]=FB112;return FB112}throw e});
}

function toast(msg){var d=document.getElementById('__toast');
  if(!d){d=document.createElement('div');d.id='__toast';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:9999;max-width:86%;padding:11px 16px;border-radius:12px;font-family:inherit;font-size:13.5px;line-height:1.7;text-align:center;color:#2a1c0c;background:linear-gradient(180deg,#f7e4ae,#e6c879);border:1px solid rgba(120,84,40,.55);box-shadow:0 10px 24px rgba(30,18,6,.45);opacity:0;transition:opacity .25s;pointer-events:none';document.body.appendChild(d)}
  d.textContent=msg;d.style.opacity='1';clearTimeout(d._t);d._t=setTimeout(function(){d.style.opacity='0'},3800)}

function startCard(cfg,onReady){
  var surahBtn=document.getElementById('surahBtn'),sheet=document.getElementById('surahSheet'),
      listEl=document.getElementById('surahList'),startBtn=document.getElementById('startBtn');
  function fillRange(){
    var arr=AYAT[cfg.surah]||[],n=arr.length||1;
    var f=document.getElementById('selFrom'),tt=document.getElementById('selTo');
    if(!f||!tt)return;
    f.innerHTML='';tt.innerHTML='';
    for(var i=1;i<=n;i++){f.innerHTML+='<option value="'+i+'">'+i+'</option>';tt.innerHTML+='<option value="'+i+'">'+i+'</option>'}
    f.value='1';tt.value=String(n);
  }
  function openSheet(){
    listEl.innerHTML='';
    Object.keys(SURAH_NAMES).map(Number).sort(function(a,b){return a-b}).forEach(function(k){
      var b=document.createElement('button');b.type='button';b.className='srow';b.textContent=shortName(SURAH_NAMES[k]);
      if(String(k)===String(cfg.surah))b.classList.add('sel');
      b.onclick=function(){pick(k)};
      listEl.appendChild(b);
    });
    sheet.classList.add('on');
  }
  function pick(k){
    var prevLabel=shortName(SURAH_NAMES[cfg.surah]||'')||surahBtn.textContent;
    sheet.classList.remove('on');surahBtn.disabled=true;surahBtn.textContent='بحمّل…';
    var settled=false;
    var guard=setTimeout(function(){
      if(settled)return;settled=true;
      if(surahBtn.textContent==='بحمّل…'){surahBtn.textContent=prevLabel;surahBtn.disabled=false}
    },14000);
    ensureSurah(k).then(function(a){
      clearTimeout(guard);settled=true;
      cfg.surah=String(k);cfg.from=1;cfg.to=Math.min(4,a.length);
      try{localStorage.setItem('knz.surah',cfg.surah)}catch(e){}
      surahBtn.textContent=shortName(SURAH_NAMES[k]||'');surahBtn.disabled=false;fillRange();
      if(typeof cfg.onChange==='function'){try{cfg.onChange(String(k))}catch(e){}}
    }).catch(function(){
      clearTimeout(guard);
      if(settled)return;settled=true;
      surahBtn.textContent=prevLabel;surahBtn.disabled=false;
      toast('مش قادر أجيب السورة، جرّبي تاني');
    });
  }
  if(surahBtn)surahBtn.addEventListener('click',openSheet);
  var sc=document.getElementById('surahClose');
  if(sc)sc.addEventListener('click',function(){sheet.classList.remove('on')});
  ensureSurah(cfg.surah).then(function(a){
    cfg.to=Math.min(cfg.to||4,a.length);fillRange();
    if(surahBtn&&SURAH_NAMES[cfg.surah])surahBtn.textContent=shortName(SURAH_NAMES[cfg.surah]);
    if(startBtn){startBtn.disabled=false;startBtn.textContent=cfg.startLabel||'يلا نبدأ'}
    if(onReady)onReady(a);
  }).catch(function(){
    if(startBtn){startBtn.disabled=false;startBtn.textContent=cfg.startLabel||'يلا نبدأ'}
    toast('مش قادر أجيب السورة، جرّبي تاني');
  });
  return {fillRange:fillRange,openSheet:openSheet,pick:pick};
}
return {AYAT:AYAT,SURAH_NAMES:SURAH_NAMES,BASM_TXT:BASM_TXT,splitBasmala:splitBasmala,ayahBody:ayahBody,
  hasBasmala:hasBasmala,arNum:arNum,wordsOf:wordsOf,cleanWord:cleanWord,shuffle:shuffle,shortName:shortName,
  ensureSurah:ensureSurah,toast:toast,startCard:startCard};
})();
