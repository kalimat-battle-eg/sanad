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
    host.insertBefore(box,t);t.classList.add('sn-hide');
  });
}

var busy=false;
function tick(){if(busy)return;busy=true;try{addFocusBtn();if(!vis()&&document.body.classList.contains('sn-focus'))setFocus(false);syncFloat();hunter();wheel();rewards();summary()}catch(e){}busy=false}
new MutationObserver(function(){tick()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['style','hidden']});
tick();
})();
