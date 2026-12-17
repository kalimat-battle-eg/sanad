/* KNZG — شريط النقاط، الصعوبة، المؤقت، الفرق، وحفظ النتائج */
window.KNZG=(function(){
var G={diff:'easy',mode:'solo',pts:0,correct:0,wrong:0,teams:[0,0],t0:0,timer:null,left:0,flex:true};
var DIFF={easy:{n:3,sec:0},med:{n:4,sec:20},hard:{n:4,sec:12}};
var CSS='#bar{position:fixed;top:0;left:0;right:0;height:28px;display:none;align-items:center;justify-content:space-between;padding:0 16px;font-family:"Segoe UI",Tahoma,sans-serif;font-size:12px;letter-spacing:.3px;color:rgba(246,229,200,.92);background:linear-gradient(180deg,rgba(6,8,16,.62),rgba(6,8,16,0));z-index:40;pointer-events:none}#bar.on{display:flex}#bar .l{color:#ffe2a8}#bar b{color:#fff0c8}#bar .t{color:#ffd88a;min-width:36px;text-align:center;font-variant-numeric:tabular-nums}.seg{display:flex;gap:6px;justify-content:center;margin-top:8px}.seg button{flex:1;font-family:inherit;font-size:13.5px;padding:9px 4px;border-radius:10px;border:1px solid rgba(120,84,40,.45);background:rgba(246,228,186,.92);color:#2b1c0a}.seg button.sel{background:linear-gradient(180deg,#ffecb8,#e0b45c);box-shadow:inset 0 0 0 1px rgba(255,224,160,.85)}#lastRec{font-family:"Segoe UI",Tahoma,sans-serif;font-size:11px;line-height:1.7;color:rgba(240,214,166,.82);margin-top:9px;min-height:14px}#endStats{font-family:"Segoe UI",Tahoma,sans-serif;font-size:12.5px;line-height:1.95;color:#e8d6b4;margin-top:2px}.strip.miss{background:linear-gradient(180deg,#ffd9a0,#e8b46a);box-shadow:0 0 18px rgba(255,190,110,.7)}';
function style(){if(document.getElementById('knzgStyle'))return;var s=document.createElement('style');s.id='knzgStyle';s.textContent=CSS;document.head.appendChild(s)}
var C={},NEXT=null,CUR=null;
function el(i){return document.getElementById(i)}
function ar(n){return (window.KNZQ&&KNZQ.arNum)?KNZQ.arNum(n):String(n)}
function sname(k){try{return KNZQ.shortName(KNZQ.SURAH_NAMES[k]||'')}catch(e){return ''}}

function inject(){
  style();
  if(!el('bar')){
    var b=document.createElement('div');b.id='bar';
    b.innerHTML='<span class="l" id="bLeft">٠</span><span id="bMid">١/١</span><span class="t" id="bRight"></span>';
    document.body.appendChild(b);
  }
  var slab=document.querySelector('#startCard .slab');
  if(slab&&!el('segDiff')){
    var d=document.createElement('div');d.className='seg';d.id='segDiff';
    d.innerHTML='<button type="button" data-d="easy" class="sel">سهل</button><button type="button" data-d="med">متوسط</button><button type="button" data-d="hard">صعب</button>';
    var m=document.createElement('div');m.className='seg';m.id='segMode';
    m.innerHTML='<button type="button" data-m="solo" class="sel">فردي</button><button type="button" data-m="team">فرق</button>';
    var lr=document.createElement('div');lr.id='lastRec';
    var firstRow=slab.querySelector('.row');
    var anchor=firstRow||el('startBtn');
    slab.insertBefore(d,anchor);slab.insertBefore(m,anchor);slab.insertBefore(lr,anchor);
    d.addEventListener('click',function(e){
      var t=e.target;if(!t||t.tagName!=='BUTTON')return;
      [].forEach.call(d.children,function(x){x.classList.remove('sel')});
      t.classList.add('sel');G.diff=t.getAttribute('data-d');
    });
    m.addEventListener('click',function(e){
      var t=e.target;if(!t||t.tagName!=='BUTTON')return;
      [].forEach.call(m.children,function(x){x.classList.remove('sel')});
      t.classList.add('sel');G.mode=t.getAttribute('data-m');
    });
  }
  var endP=document.querySelector('#endCard .slab');
  if(endP&&!el('endStats')){
    var s=document.createElement('div');s.id='endStats';
    var btn=el('againBtn');if(btn)endP.insertBefore(s,btn);else endP.appendChild(s);
  }
  paintLast();
}
function paintLast(){
  var box=el('lastRec');if(!box)return;
  var arr=[];try{arr=JSON.parse(localStorage.getItem('knz.results')||'[]')}catch(e){}
  if(!arr.length){box.textContent='';return}
  var r=arr[0],d=new Date(r.d);
  box.textContent='آخر نتيجة: '+ar(r.c)+' من '+ar(r.n)+' · '+sname(r.s)+' · '+(r.m==='team'?'فرق':'فردي')+' · '+ar(d.getDate())+'/'+ar(d.getMonth()+1);
}
function saveRec(n){
  try{
    var k='knz.results',arr=JSON.parse(localStorage.getItem(k)||'[]');
    arr.unshift({d:Date.now(),s:String(C.CFG.surah),p:G.pts,c:G.correct,n:n,m:G.mode,t:G.teams.slice(),sec:Math.round((Date.now()-G.t0)/1000)});
    localStorage.setItem(k,JSON.stringify(arr.slice(0,5)));
  }catch(e){}
}
function curTeam(){return G.mode==='team'?((C.idx?C.idx():((C.st&&C.st.qi)||0))%2):0}
function barShow(on){var b=el('bar');if(b)b.classList.toggle('on',!!on)}
function barUpdate(){
  var L=el('bLeft'),M=el('bMid'),R=el('bRight');if(!L)return;
  if(G.mode==='team'){var c=curTeam();
    L.innerHTML=(c===0?'<b>أ '+ar(G.teams[0])+'</b>':'أ '+ar(G.teams[0]))+' · '+(c===1?'<b>ب '+ar(G.teams[1])+'</b>':'ب '+ar(G.teams[1]));
  }else{L.textContent=ar(G.pts)+' نقطة'}
  var n=C.count?C.count():((C.st&&C.st.q)?C.st.q.length:(C.st.rounds||0));
  var i=C.idx?C.idx():((C.st&&C.st.qi)||0);
  M.textContent=ar(Math.min(i+1,n||1))+'/'+ar(n||0);
  R.textContent=DIFF[G.diff].sec?ar(Math.max(G.left,0)):'';
}
function startTimer(){
  clearInterval(G.timer);
  var sec=DIFF[G.diff].sec;G.left=sec;
  if(!sec){barUpdate();return}
  barUpdate();
  G.timer=setInterval(function(){
    if(!C.st||!C.st.running){clearInterval(G.timer);return}
    G.left--;
    if(G.left<=0){G.left=0;clearInterval(G.timer);barUpdate();timeUp();return}
    barUpdate();
  },1000);
}
function timeUp(){
  if(!C.st||!C.st.running||C.st.busy)return;
  C.st.busy=true;
  var cont=C.chips&&C.chips();
  if(cont&&CUR){var kids=[].slice.call(cont.children);
    for(var i=0;i<kids.length;i++){if(kids[i].textContent===CUR)kids[i].classList.add('miss')}}
  setTimeout(function(){if(C.st)C.st.busy=false;if(NEXT)NEXT()},860);
}
function trimOpts(q){
  if(!G.flex||!q||!q.opts)return;
  var want=DIFF[G.diff].n-1;
  if(q.opts.length>want)q.opts=q.opts.slice(0,want);
}
return {
  attach:function(ctx){C=ctx||{}},
  inject:inject,
  begin:function(){
    G.pts=0;G.correct=0;G.wrong=0;G.teams=[0,0];G.t0=Date.now();CUR=null;
    barShow(true);barUpdate();
  },
  preStart:function(cfg){
    if(G.mode==='team'&&cfg&&cfg.rounds&&cfg.rounds%2)cfg.rounds=cfg.rounds+1;
  },
  afterRender:function(ans){CUR=ans||null;barUpdate();startTimer()},
  hit:function(){G.correct++;if(G.mode==='team'){G.teams[curTeam()]++}else{G.pts++}barUpdate()},
  miss:function(){G.wrong++;},
  setNext:function(fn){NEXT=fn},
  trimOpts:trimOpts,
  end:function(n){
    clearInterval(G.timer);
    var secs=Math.max(0,Math.round((Date.now()-G.t0)/1000));
    var mm=Math.floor(secs/60),ss=secs%60;
    var tm=ar(mm)+':'+(ss<10?'٠':'')+ar(ss);
    barUpdate();
    setTimeout(function(){barShow(false)},420);
    var line=el('endLine'),stat=el('endStats');
    if(G.mode==='team'){
      var a=G.teams[0],b=G.teams[1];
      if(line&&!C.keepLine)line.textContent='فريق أ '+ar(a)+' · فريق ب '+ar(b);
      if(stat)stat.innerHTML=(C.keepLine?('فريق أ '+ar(a)+' · فريق ب '+ar(b)+'<br>'):'')+(a===b?'تعادل':(a>b?'فريق أ كسب':'فريق ب كسب'))+'<br>الوقت: '+tm;
    }else{
      if(line&&!C.keepLine)line.textContent='النقاط: '+ar(G.pts);
      if(stat)stat.innerHTML=(C.keepLine?('النقاط: '+ar(G.pts)+'<br>'):'')+'الصح: '+ar(G.correct)+' من '+ar(n||(G.correct+G.wrong))+'<br>الوقت: '+tm;
    }
    saveRec(n||(G.correct+G.wrong));paintLast();
  },
  diff:function(){return G.diff},
  mode:function(){return G.mode}
};
})();
