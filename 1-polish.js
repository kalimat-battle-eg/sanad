(function(){
'use strict';
var AR=(function(){try{return JSON.parse(localStorage.getItem('tt.lang.v1'))!=='en'}catch(e){return true}})();
var T=AR?{focus:'\u062A\u0631\u0643\u064A\u0632',show:'\u2190 \u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0642\u0648\u0627\u0626\u0645',excl:'\u0627\u0644\u0645\u0633\u062A\u0628\u0639\u062F\u0648\u0646 (\u0627\u0636\u063A\u0637 \u0644\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0627\u0633\u0645)',all:'\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0643\u0644',w:'\u0627\u0644\u062E\u0637\u0623',c:'\u0627\u0644\u0635\u0648\u0627\u0628'}:{focus:'Focus',show:'\u2190 Show menus',excl:'Excluded (tap to restore)',all:'Restore all',w:'Mistake',c:'Correct'};
function $(s,r){return (r||document).querySelector(s)}
function vis(){return $('.tt-full:not([hidden])')}
/* focus mode */
var fl=null;
function setFocus(on){document.body.classList.toggle('sn-focus',!!on);syncFloat()}
function syncFloat(){var on=document.body.classList.contains('sn-focus')&&vis();if(on&&!fl){fl=document.createElement('button');fl.type='button';fl.className='sn-float';fl.textContent=T.show;fl.onclick=function(){setFocus(false)};document.body.appendChild(fl)}else if(!on&&fl){fl.remove();fl=null}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('sn-focus'))setFocus(false)});
function addFocusBtn(){var tb=document.querySelectorAll('.tt-full .tt-topbar');tb.forEach(function(b){if(b.querySelector('.sn-fbtn')||!b.querySelector('.tt-topname'))return;var x=document.createElement('button');x.type='button';x.className='sn-fbtn';x.setAttribute('aria-label',T.focus);x.title=T.focus;x.textContent='\u{1F5A5}\uFE0F '+T.focus;x.onclick=function(){setFocus(true)};b.appendChild(x)})}
/* normalise for diff */
function strip(s){return s.replace(/[\u064B-\u065F\u0670\u0640]/g,'')}
function words(s){return s.replace(/^[^\u0600-\u06FFA-Za-z0-9]+/,'').split(/\s+/).filter(Boolean)}
function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function hunter(){
  var q=$('.tt-body-hunter .tt-qcard');if(!q)return;
  var w=$('.tt-wrong',q),a=$('.tt-a',q),box=$('.sn-diff',q);
  if(!a||!w){if(box)box.remove();if(w)w.classList.remove('sn-hide');if(a)a.classList.remove('sn-hide');return}
  var wt=w.getAttribute('data-sn')?w.getAttribute('data-sn'):w.textContent,at=a.textContent;
  var sig=wt+'|'+at;if(box&&box.getAttribute('data-sig')===sig)return;
  if(box)box.remove();
  var ww=words(wt.replace(/^\u274C\s*/,'')),aw=words(at.replace(/^\u2705\s*/,''));
  var sa=aw.map(strip),sw=ww.map(strip);
  var h1=ww.map(function(x,i){return sa.indexOf(sw[i])<0?'<mark class="sn-bad">'+esc(x)+'</mark>':esc(x)}).join(' ');
  var h2=aw.map(function(x,i){return sw.indexOf(sa[i])<0?'<mark class="sn-good">'+esc(x)+'</mark>':esc(x)}).join(' ');
  box=document.createElement('div');box.className='sn-diff';box.setAttribute('data-sig',sig);
  box.innerHTML='<div class="sn-row sn-w"><span class="sn-lab">\u274C '+T.w+'</span>'+h1+'</div><div class="sn-row sn-c"><span class="sn-lab">\u2705 '+T.c+'</span>'+h2+'</div>';
  w.parentNode.insertBefore(box,w);w.classList.add('sn-hide');a.classList.add('sn-hide');
}
/* wheel */
var excluded=[],lastWinner='',prevNames=null;
function ta(){return $('.tt-body-wheel textarea')}
function names(){var t=ta();return t?t.value.split('\n').map(function(s){return s.trim()}).filter(Boolean):[]}
function setNames(list){var t=ta();var d=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');d.set.call(t,list.join('\n'));t.dispatchEvent(new Event('input',{bubbles:true}))}
function renderExcl(){
  var side=$('.tt-body-wheel .tt-wheel-side');if(!side)return;var box=$('.sn-excl',side);
  var sg=excluded.join('\u0001');if(box&&box.getAttribute('data-sg')===sg)return;
  if(!excluded.length){if(box)box.remove();return}
  if(!box){box=document.createElement('div');box.className='sn-excl';var sets=$('.tt-sets',side);side.insertBefore(box,sets||null)}
  box.setAttribute('data-sg',sg);box.innerHTML='<h4>'+T.excl+'</h4><div class="sn-excl-list"></div><button type="button" class="sn-restore-all">'+T.all+'</button>';
  var l=$('.sn-excl-list',box);
  excluded.forEach(function(n){var b=document.createElement('button');b.type='button';b.className='sn-chip';b.innerHTML='<span></span><b>\u21A9</b>';b.firstChild.textContent=n;b.onclick=function(){restore([n])};l.appendChild(b)});
  $('.sn-restore-all',box).onclick=function(){restore(excluded.slice())};
}
function restore(list){var cur=names();list.forEach(function(n){if(cur.indexOf(n)<0)cur.push(n);var i=excluded.indexOf(n);if(i>=0)excluded.splice(i,1)});setNames(cur);renderExcl()}
function wheel(){
  var box=$('.tt-body-wheel');if(!box){excluded=[];prevNames=null;return}
  var cur=names();
  if(prevNames){prevNames.forEach(function(n){if(cur.indexOf(n)<0&&n===lastWinner&&excluded.indexOf(n)<0){excluded.push(n)}})}
  prevNames=cur.slice();renderExcl();
  var win=$('.tt-win',box),svg=$('.tt-wheel',box);
  if(win){var c=win.cloneNode(true);c.querySelectorAll('button').forEach(function(x){x.remove()});var nm=c.textContent.replace(/^\s*\u{1F389}\s*/u,'').trim();
    if(nm)lastWinner=nm;
    if(svg&&!svg.getAttribute('data-sn-win')){var th=parseFloat((svg.style.transform.match(/-?[\d.]+/)||[0])[0]);var gs=svg.querySelectorAll(':scope>g');var N=gs.length;if(N>1){var ang=((-th)%360+360)%360;var idx=Math.floor(ang/(360/N))%N;gs.forEach(function(g,i){g.classList.toggle('sn-win',i===idx);g.classList.toggle('sn-dim',i!==idx)});svg.setAttribute('data-sn-win','1')}}
  }else if(svg&&svg.getAttribute('data-sn-win')){svg.removeAttribute('data-sn-win');svg.querySelectorAll(':scope>g').forEach(function(g){g.classList.remove('sn-win','sn-dim')})}
}

/* ---- phase 2: rewards ---- */
var ac=null;
function soundOn(){var f=vis();if(!f)return false;var b=[].slice.call(f.querySelectorAll('button[aria-pressed]')).filter(function(x){return /\u{1F50A}|\u{1F507}/u.test(x.textContent)})[0];return b?b.getAttribute('aria-pressed')==='true':false}
function chime(notes){if(!soundOn())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime;notes.forEach(function(n,i){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=n;g.gain.setValueAtTime(0,t+i*.12);g.gain.linearRampToValueAtTime(.12,t+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.12+.35);o.connect(g);g.connect(ac.destination);o.start(t+i*.12);o.stop(t+i*.12+.4)})}catch(e){}}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n){if(reduce)return;var box=document.createElement('div');box.className='sn-fx';var cs=['#f5c44e','#14553f','#1d4ed8','#b91c1c','#7e22ce','#0e7490','#f97316'];for(var i=0;i<(n||46);i++){var p=document.createElement('i');p.className='sn-conf';p.style.left=Math.random()*100+'%';p.style.background=cs[i%cs.length];p.style.setProperty('--x',(Math.random()*160-80)+'px');p.style.setProperty('--r',(Math.random()*900-200)+'deg');p.style.setProperty('--d',(1.3+Math.random()*1.2)+'s');p.style.animationDelay=(Math.random()*.25)+'s';box.appendChild(p)}document.body.appendChild(box);setTimeout(function(){box.remove()},3000)}
function toast(msg){var o=$('.sn-toast');if(o)o.remove();var t=document.createElement('div');t.className='sn-toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.remove()},2500)}
function bump(el){el.classList.remove('sn-bump');void el.offsetWidth;el.classList.add('sn-bump')}
var scores=[],lastBingo='',clockPrev='',chainN=0,winSeen='';
var BAD=AR?{c:'\u0623\u062D\u0633\u0646\u062A\u0645!',pts:'\u0646\u0642\u0637\u0629',lead:'\u0648\u0635\u0644 \u0625\u0644\u0649',end:'\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A!',chain:'\u0633\u0644\u0633\u0644\u0629 \u0645\u0646',words:'\u0643\u0644\u0645\u0627\u062A'}:{c:'Well done!',pts:'pts',lead:'reached',end:"Time's up!",chain:'Chain of',words:'words'};
function rewards(){
  var f=vis();if(!f){scores=[];lastBingo='';clockPrev='';chainN=0;winSeen='';return}
  var sc=f.querySelectorAll('.tt-score');
  if(sc.length){var cur=[].map.call(sc,function(e){return parseInt(e.textContent,10)||0});
    if(scores.length===cur.length){cur.forEach(function(v,i){if(v>scores[i]){bump(sc[i]);chime([660,880]);if(v>=5&&Math.floor(v/5)>Math.floor(scores[i]/5)){var nm=sc[i].parentNode.querySelector('.tt-team-name');var medal=v>=20?'\u{1F451}':v>=10?'\u{1F947}':'\u{1F31F}';toast(medal+' '+(nm&&nm.value?nm.value+' ':'')+BAD.lead+' '+v+' '+BAD.pts);confetti(60);chime([523,659,784,1047])}}})}
    scores=cur}
  var bn=$('.tt-bingo-now',f);if(bn&&f.querySelector('.tt-body-bingo')){var t=bn.textContent;if(t!==lastBingo){if(lastBingo&&t!=='?'){bump(bn);chime([784])}lastBingo=t}}
  var ck=$('.tt-clock',f);if(ck){var c=ck.textContent.trim();if(clockPrev&&clockPrev!=='00:00'&&c==='00:00'){ck.classList.add('sn-end');confetti(40);chime([880,660,880,660])}if(c!=='00:00')ck.classList.remove('sn-end');clockPrev=c}
  var w=$('.tt-win',f);if(w){var wt=w.textContent;if(wt!==winSeen){winSeen=wt;confetti(70);chime([523,659,784])}}else winSeen='';
  var ch=f.querySelectorAll('.tt-chain .tt-link');if(f.querySelector('.tt-body-chain')){var n=ch.length;if(n>chainN&&n>0&&n%5===0){toast('\u{1F517} '+BAD.chain+' '+n+' '+BAD.words);confetti(40);chime([523,784])}chainN=n}
}
/* ---- summary card ---- */
function summary(){
  document.querySelectorAll('textarea[readonly]').forEach(function(t){
    var v=t.value||'';if(v.indexOf('\u{1F4CB}')!==0)return;
    var host=t.parentNode,box=host.querySelector('.sn-sum');
    if(box&&box.getAttribute('data-v')===v)return;
    if(box)box.remove();
    var L=v.split('\n').map(function(s){return s.trim()}).filter(Boolean);
    box=document.createElement('div');box.className='sn-sum';box.setAttribute('data-v',v);
    var h=document.createElement('h3');h.textContent=L[0];box.appendChild(h);
    L.slice(1).forEach(function(s){var i=s.indexOf(':');var r=document.createElement('div');r.className='sn-r';if(i>0&&i<40){var k=document.createElement('span');k.className='sn-k';k.textContent=s.slice(0,i);var x=document.createElement('span');x.className='sn-v';x.textContent=s.slice(i+1).trim();r.appendChild(k);r.appendChild(x)}else{var x2=document.createElement('span');x2.className='sn-v';x2.textContent=s;r.appendChild(x2)}box.appendChild(r)});
    host.insertBefore(box,t);t.classList.add('sn-hide');addCopyFmt(box,v);
  });
}

/* ---- formatted summary copy ---- */
var TC=AR?{btn:'\u{1F4CB} \u0646\u0633\u062E \u0645\u0644\u062E\u0635 \u0645\u0646\u0633\u0642',ok:'\u2705 \u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0645\u0644\u062E\u0635\u060C \u062C\u0627\u0647\u0632 \u0644\u0644\u0625\u0631\u0633\u0627\u0644',fail:'\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E. \u062D\u062F\u0651\u062F \u0627\u0644\u0646\u0635 \u0648\u0627\u0646\u0633\u062E\u0647 \u064A\u062F\u0648\u064A\u064B\u0627'}:{btn:'\u{1F4CB} Copy formatted summary',ok:'\u2705 Summary copied, ready to send',fail:'Copy failed. Select the text and copy it manually'};
function fmtSummary(v){
  var L=v.split('\n').map(function(s){return s.trim()}).filter(Boolean);
  var d='';try{d=new Date().toLocaleDateString(AR?'ar-EG':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}catch(e){}
  var o=[L[0]];if(d)o.push(d);o.push('\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501');
  L.slice(1).forEach(function(s){
    var i=s.indexOf(':');
    if(i>0&&i<40){var k=s.slice(0,i).trim(),val=s.slice(i+1).trim();var it=val.split(/[\u060C|]\s*/).map(function(x){return x.trim()}).filter(Boolean);o.push('',k);it.forEach(function(x){o.push('\u2022 '+x)})}
    else{o.push('\u2022 '+s)}
  });
  return o.join('\n');
}
function copyText(t,cb){
  function fb(){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=document.execCommand('copy');a.remove();cb(ok)}catch(e){cb(false)}}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(function(){cb(true)},fb)}else fb();
}
function addCopyFmt(box,v){
  if(box.querySelector('.sn-copyfmt'))return;
  var b=document.createElement('button');b.type='button';b.className='sn-copyfmt';b.textContent=TC.btn;
  b.onclick=function(){copyText(fmtSummary(v),function(ok){toast(ok?TC.ok:TC.fail)})};
  box.appendChild(b);
}
/* ---- board pointer / quick highlight ---- */
var TP=AR?{btn:'\u{1F526} \u0645\u0624\u0634\u0631',laser:'\u{1F534} \u0644\u064A\u0632\u0631',hl:'\u{1F58D}\uFE0F \u062A\u0645\u064A\u064A\u0632',tip:'\u0645\u0624\u0634\u0631 \u0636\u0648\u0626\u064A \u0644\u0627 \u064A\u062A\u0631\u0643 \u0623\u062B\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0648\u0631\u0629'}:{btn:'\u{1F526} Pointer',laser:'\u{1F534} Laser',hl:'\u{1F58D}\uFE0F Highlight',tip:'Light pointer that leaves no marks on the board'};
var P={on:false,mode:'laser',pts:[],cur:null,down:false,raf:0,ov:null,cv:null,btn:null,mb:null,bar:null};
function ptrDraw(){
  P.raf=0;var cv=P.cv;if(!cv||!P.ov)return;var r=P.ov.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  var W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,r.width,r.height);
  var now=performance.now(),life=P.mode==='laser'?500:1600;
  P.pts=P.pts.filter(function(p){return p.brk||now-p.t<life});
  var pts=P.pts;c.lineCap='round';c.lineJoin='round';
  for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i];if(b.brk)continue;var f=1-(now-b.t)/life;if(f<=0)continue;
    if(P.mode==='laser'){c.strokeStyle='rgba(239,68,68,'+(0.55*f)+')';c.lineWidth=5+4*f;c.shadowColor='rgba(239,68,68,.9)';c.shadowBlur=14}
    else{c.strokeStyle='rgba(250,204,21,'+(0.5*f)+')';c.lineWidth=26;c.shadowBlur=0}
    c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  c.shadowBlur=0;
  if(P.cur&&P.cur.vis){c.beginPath();c.fillStyle=P.mode==='laser'?'#ef4444':'rgba(250,204,21,.85)';c.shadowColor=P.mode==='laser'?'rgba(239,68,68,.95)':'rgba(250,204,21,.9)';c.shadowBlur=P.mode==='laser'?22:10;c.arc(P.cur.x,P.cur.y,P.mode==='laser'?9:13,0,6.2832);c.fill();c.shadowBlur=0;
    if(P.mode==='laser'){c.beginPath();c.fillStyle='#fff';c.arc(P.cur.x,P.cur.y,3.2,0,6.2832);c.fill()}}
  if(pts.length||(P.cur&&P.cur.vis))P.raf=requestAnimationFrame(ptrDraw);
}
function ptrKick(){if(!P.raf)P.raf=requestAnimationFrame(ptrDraw)}
function ptrXY(e){var r=P.ov.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
function ptrOn(st){
  P.on=true;if(P.btn)P.btn.classList.add('sn-on');if(P.bar)P.bar.classList.add('sn-ptr-active');if(P.mb)P.mb.hidden=false;
  if(P.ov&&P.ov.parentNode===st)return;if(P.ov)P.ov.remove();
  var ov=document.createElement('div');ov.className='sn-ptrov';var cv=document.createElement('canvas');ov.appendChild(cv);st.appendChild(ov);P.ov=ov;P.cv=cv;
  function stop(e){e.stopPropagation()}
  ['mousedown','mouseup','click','touchstart','touchmove','touchend','contextmenu','dblclick'].forEach(function(n){ov.addEventListener(n,function(e){stop(e);if(n==='touchmove'||n==='touchstart')e.preventDefault()},{passive:false})});
  ov.addEventListener('pointerdown',function(e){stop(e);e.preventDefault();try{ov.setPointerCapture(e.pointerId)}catch(x){}P.down=true;var p=ptrXY(e);P.cur={x:p.x,y:p.y,vis:true};P.pts.push({x:p.x,y:p.y,t:performance.now(),brk:true});ptrKick()});
  ov.addEventListener('pointermove',function(e){stop(e);var mouse=e.pointerType==='mouse';if(!mouse&&!P.down)return;var p=ptrXY(e);P.cur={x:p.x,y:p.y,vis:true};if(P.mode==='laser'||P.down)P.pts.push({x:p.x,y:p.y,t:performance.now()});if(P.pts.length>400)P.pts.splice(0,100);ptrKick()});
  function up(e){stop(e);P.down=false;if(P.cur&&(e.pointerType!=='mouse'||e.type==='pointerleave'))P.cur.vis=false;ptrKick()}
  ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);ov.addEventListener('pointerleave',function(e){stop(e);if(e.pointerType==='mouse'){P.cur&&(P.cur.vis=false);ptrKick()}});
}
function ptrOff(){
  P.on=false;P.down=false;P.pts=[];P.cur=null;if(P.ov){P.ov.remove();P.ov=null;P.cv=null}
  if(P.btn)P.btn.classList.remove('sn-on');if(P.bar)P.bar.classList.remove('sn-ptr-active');if(P.mb)P.mb.hidden=true;
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&P.on)ptrOff()});
function boardPtr(){
  var bar=$('.bd-bar'),st=$('.bd-stage');
  if(!bar||!st||!vis()){if(P.on)ptrOff();P.btn=null;P.mb=null;P.bar=null;return}
  P.bar=bar;
  if(!bar.querySelector('.sn-ptr')){
    var mv=null;bar.querySelectorAll('button.tt-btn').forEach(function(b){if(!mv&&b.textContent.indexOf('\u062A\u062D\u0631\u064A\u0643')>-1)mv=b});
    var b=document.createElement('button');b.type='button';b.className='tt-btn sn-ptr';b.textContent=TP.btn;b.title=TP.tip;b.setAttribute('aria-label',TP.tip);
    var m=document.createElement('button');m.type='button';m.className='tt-btn sn-ptrm';m.hidden=!P.on;m.textContent=P.mode==='laser'?TP.laser:TP.hl;
    b.onclick=function(){var s=$('.bd-stage');if(P.on)ptrOff();else if(s)ptrOn(s)};
    m.onclick=function(){P.mode=P.mode==='laser'?'hl':'laser';m.textContent=P.mode==='laser'?TP.laser:TP.hl;P.pts=[];ptrKick()};
    var ref=mv?mv.nextSibling:bar.children[3];bar.insertBefore(b,ref);bar.insertBefore(m,b.nextSibling);P.btn=b;P.mb=m;
    bar.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button');if(t&&P.on&&!t.classList.contains('sn-ptr')&&!t.classList.contains('sn-ptrm')&&!t.classList.contains('sn-q'))ptrOff()},true);
    if(P.on){b.classList.add('sn-on')}
  }else{P.btn=bar.querySelector('.sn-ptr');P.mb=bar.querySelector('.sn-ptrm')}
  if(P.on&&st&&(!P.ov||P.ov.parentNode!==st))ptrOn(st);
}


/* ---- paywall help: copy the wallet number, exact-number warning, retry line ---- */
var PW=AR?{cp:'\u{1F4CB} \u0627\u0646\u0633\u062E\u064A \u0631\u0642\u0645 \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634',cpped:'\u2705 \u0627\u062A\u0646\u0633\u062E',warn:'\u26A0\uFE0F \u0645\u0647\u0645: \u0627\u0643\u062A\u0628\u064A \u0641\u064A \u0627\u0644\u062E\u0627\u0646\u0629 \u062A\u062D\u062A \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0644\u064A \u0647\u062A\u062D\u0648\u0651\u0644\u064A \u0645\u0646\u0647 \u0628\u0627\u0644\u0638\u0628\u0637. \u0644\u0648 \u062D\u0648\u0651\u0644\u062A\u064A \u0645\u0646 \u0631\u0642\u0645 \u062A\u0627\u0646\u064A\u060C \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0645\u0634 \u0647\u064A\u0641\u062A\u062D.',help:'\u0644\u0648 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0648\u0635\u0644 \u0648\u0644\u0633\u0647 \u0645\u0642\u0641\u0648\u0644 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u062A\u064A\u0646: \u062F\u0648\u0633\u064A \u00AB\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062F\u0641\u0639\u00BB \u062A\u0627\u0646\u064A. \u0648\u0644\u0648 \u0628\u0631\u0636\u0647 \u0645\u0642\u0641\u0648\u0644\u060C \u0643\u0644\u0645\u064A\u0646\u064A \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645.'}:{cp:'\u{1F4CB} Copy the number',cpped:'\u2705 Copied',warn:'\u26A0\uFE0F Important: type below the exact number you pay from. A transfer from another number will not unlock.',help:'If your transfer arrived and it is still locked after two minutes, tap Check payment again. If it is still locked, contact me on the same number.'};
function pwCopy(txt,btn){
  function ok(){btn.textContent=PW.cpped;setTimeout(function(){btn.textContent=PW.cp},2000)}
  function fb(){try{var a=document.createElement('textarea');a.value=txt;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,txt.length);document.execCommand('copy');a.remove();ok()}catch(e){}}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(ok,fb);else fb();
}
function paywall(){
  var card=document.querySelector('.tt-gate-card');if(!card)return;
  var wal=card.querySelector('.tt-gate-wallet');if(!wal)return;
  var num=(wal.textContent||'').replace(/[^0-9]/g,'');
  if(num.length<8)return;
  if(!card.querySelector('.sn-copywal')){
    var b=document.createElement('button');b.type='button';b.className='sn-copywal';
    b.style.cssText='width:100%;border:0;border-radius:12px;padding:11px;font:800 16px system-ui,sans-serif;background:#14553f;color:#fff;cursor:pointer';
    b.textContent=PW.cp;b.onclick=function(){pwCopy(num,b)};
    wal.parentNode.insertBefore(b,wal.nextSibling);
  }
  if(!card.querySelector('.sn-paywarn')){
    var w=document.createElement('div');w.className='sn-paywarn';w.textContent=PW.warn;
    w.style.cssText='background:#fef3c7;color:#78350f;border-radius:12px;padding:10px 12px;font:700 15px system-ui,sans-serif;line-height:1.7';
    var anchor=card.querySelector('.sn-copywal')||wal;
    anchor.parentNode.insertBefore(w,anchor.nextSibling);
  }
  if(!card.querySelector('.sn-payhelp')){
    var row=card.querySelector('.tt-row');
    var h=document.createElement('div');h.className='sn-payhelp';h.textContent=PW.help;
    h.style.cssText='color:#475569;font:600 14px system-ui,sans-serif;line-height:1.7;text-align:center';
    if(row&&row.parentNode)row.parentNode.insertBefore(h,row.nextSibling);else card.appendChild(h);
  }
  var hs=card.querySelectorAll('.tt-hint');
  for(var i=0;i<hs.length;i++){if(/^build\b/.test((hs[i].textContent||'').trim()))hs[i].style.display='none'}
}

var busy=false;
function tick(){if(busy)return;busy=true;try{paywall();addFocusBtn();if(!vis()&&document.body.classList.contains('sn-focus'))setFocus(false);syncFloat();hunter();wheel();rewards();summary();boardPtr()}catch(e){}busy=false}
new MutationObserver(function(){tick()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['style','hidden']});
tick();
})();
