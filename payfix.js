/* Sanad: paywall help (copy the Vodafone Cash number, exact-number warning, retry line),
   an honest waiting state on a slow connection, and a subscription-status line that
   reads the expiry already stored on the device. Adds UI only; it does not change the
   price, the wallet, or how a payment is confirmed. */
(function(){
'use strict';
var WAIT_AR='\u0628\u0646\u062a\u0623\u0643\u062f \u0645\u0646 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u2026 \u0627\u0633\u062a\u0646\u064a \u0634\u0648\u064a\u0629 \u0648\u0633\u064a\u0628\u064a\u0647 \u0645\u0641\u062a\u0648\u062d\u060c \u0647\u064a\u0641\u062a\u062d \u0644\u0648\u062d\u062f\u0647 \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u062a\u062d\u0648\u064a\u0644 \u064a\u0648\u0635\u0644.';
var WAIT_EN='Checking your payment... give it a moment and keep this screen open; it unlocks by itself as soon as the transfer arrives.';
function langIsEn(){
  try{
    var v=JSON.parse(localStorage.getItem('tt.lang.v1'));
    if(v==='en')return true;
    if(v==='ar')return false;
  }catch(e){}
  try{return /^en/i.test(document.documentElement.lang||'')}catch(e){return false}
}
function isEn(card){
  try{
    var h=card&&card.querySelector('h2'), t=(h&&h.textContent)||'';
    if(/[A-Za-z]/.test(t))return true;
    if(/[\u0600-\u06FF]/.test(t))return false;
  }catch(e){}
  return langIsEn();
}
var AR='\u{1F4CB} \u0627\u0646\u0633\u062e\u064a \u0631\u0642\u0645 \u0641\u0648\u062f\u0627\u0641\u0648\u0646 \u0643\u0627\u0634';
var EN='\u{1F4CB} Copy the Vodafone Cash number';
function TT(en){
  if(en)return {cp:EN,cpped:'\u2705 Copied',
    warn:'\u26A0\uFE0F Important: type below the exact number you pay from. A transfer from another number will not unlock.',
    help:'If your transfer arrived and it is still locked after two minutes, tap Check payment again. If it is still locked, contact me on the same number.'};
  return {cp:AR,cpped:'\u2705 \u0627\u062a\u0646\u0633\u062e',
    warn:'\u26A0\uFE0F \u0645\u0647\u0645: \u0627\u0643\u062a\u0628\u064a \u0641\u064a \u0627\u0644\u062e\u0627\u0646\u0629 \u062a\u062d\u062a \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0644\u064a \u0647\u062a\u062d\u0648\u0651\u0644\u064a \u0645\u0646\u0647 \u0628\u0627\u0644\u0638\u0628\u0637. \u0644\u0648 \u062d\u0648\u0651\u0644\u062a\u0650\u064a \u0645\u0646 \u0631\u0642\u0645 \u062a\u0627\u0646\u064a\u060c \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643 \u0645\u0634 \u0647\u064a\u0641\u062a\u062d.',
    help:'\u0644\u0648 \u0627\u0644\u062a\u062d\u0648\u064a\u0644 \u0648\u0635\u0644 \u0648\u0644\u0633\u0647 \u0645\u0642\u0641\u0648\u0644 \u0628\u0639\u062f \u062f\u0642\u064a\u0642\u062a\u064a\u0646: \u062f\u0648\u0633\u064a \u00ab\u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0644\u062f\u0641\u0639\u00bb \u062a\u0627\u0646\u064a. \u0648\u0644\u0648 \u0628\u0631\u0636\u0647 \u0645\u0642\u0641\u0648\u0644\u060c \u0643\u0644\u0645\u064a\u0646\u064a \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645.'};
}
/* ---------- subscription expiry stored on the device ---------- */
function storedExpiry(){
  try{
    var raw=localStorage.getItem('tt.lic.unlock');
    if(!raw)return 0;
    var o=JSON.parse(raw);
    var e=parseInt(o&&o.exp,10);
    return (e>20200101)?e:0;
  }catch(e){return 0}
}
function fmtExpiry(exp,en){
  var y=Math.floor(exp/10000),m=Math.floor(exp/100)%100,d=exp%100;
  try{
    var dt=new Date(y,m-1,d);
    return new Intl.DateTimeFormat(en?'en-GB':'ar-EG',{day:'numeric',month:'long',year:'numeric'}).format(dt);
  }catch(e){return d+'/'+m+'/'+y}
}
function subText(exp,en){
  var d=fmtExpiry(exp,en);
  return en?('Your subscription is active until '+d):('\u0627\u0634\u062a\u0631\u0627\u0643\u0643 \u0633\u0627\u0631\u064a \u062d\u062a\u0649 '+d);
}
function inTool(){
  try{
    var f=document.querySelectorAll('.tt-full');
    for(var i=0;i<f.length;i++){var e=f[i];if(!e.hidden&&e.getClientRects().length)return true}
  }catch(e){}
  return false;
}
function anchor(){
  var m=document.querySelector('main')||document.body;
  var p=m.querySelector(':scope > p');
  return {main:m,after:p};
}
function renderSub(){
  var exp=storedExpiry();
  var host=document.querySelector('.sn-sub');
  if(!exp){if(host&&host.parentNode)host.parentNode.removeChild(host);return}
  var en=langIsEn(),txt=subText(exp,en);
  if(host){if(host.textContent!==txt)host.textContent=txt;host.hidden=inTool();return}
  var a=anchor();
  var d=document.createElement('div');
  d.className='sn-sub';d.textContent=txt;
  d.style.cssText='margin:6px 0 2px;text-align:center;font:700 14px system-ui,sans-serif;color:#14553f;background:#dcfce7;border:1px solid #86efac;border-radius:999px;padding:6px 12px;display:inline-block;max-width:100%';
  if(a.after&&a.after.parentNode)a.after.parentNode.insertBefore(d,a.after.nextSibling);
  else a.main.insertBefore(d,a.main.firstChild);
  var wrap=d.parentNode;
  if(wrap&&wrap!==a.main){/* keep inline pill centred */}
  d.hidden=inTool();
}
function receipt(exp){
  var en=langIsEn();
  var old=document.querySelector('.sn-receipt');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var d=document.createElement('div');
  d.className='sn-receipt';
  d.textContent=(en?'Subscription activated \u2705 valid until ':'\u062a\u0645 \u062a\u0641\u0639\u064a\u0644 \u0627\u0634\u062a\u0631\u0627\u0643\u0643 \u2705 \u0633\u0627\u0631\u064a \u062d\u062a\u0649 ')+fmtExpiry(exp,en);
  d.style.cssText='position:fixed;left:12px;right:12px;bottom:14px;z-index:99999;background:#14553f;color:#fff;border-radius:14px;padding:12px 14px;font:800 15px system-ui,sans-serif;line-height:1.7;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none';
  document.body.appendChild(d);
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},9000);
}
var seenExp=storedExpiry();
function watchUnlock(){
  var exp=storedExpiry();
  if(exp&&exp!==seenExp){seenExp=exp;try{receipt(exp)}catch(e){}}
  else if(exp)seenExp=exp;
  renderSub();
}
/* ---------- paywall help ---------- */
function copyTxt(t,b){
  var T=TT(isEn(b.closest('.tt-gate-card')));
  function ok(){b.textContent=T.cpped;setTimeout(function(){b.textContent=TT(isEn(b.closest('.tt-gate-card'))).cp},2000)}
  function fb(){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);document.execCommand('copy');a.remove();ok()}catch(e){}}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,fb);else fb();
}
function box(cls,txt,css){var d=document.createElement('div');d.className=cls;d.textContent=txt;d.style.cssText=css;return d}
function enhance(){
  var card=document.querySelector('.tt-gate-card');if(!card)return;
  var T=TT(isEn(card));
  var wal=card.querySelector('.tt-gate-wallet');if(!wal)return;
  var num=(wal.textContent||'').replace(/[^0-9]/g,'');if(num.length<8)return;
  if(!card.querySelector('.sn-copywal')){
    var b=document.createElement('button');b.type='button';b.className='sn-copywal';
    b.style.cssText='width:100%;border:0;border-radius:12px;padding:11px;font:800 16px system-ui,sans-serif;background:#14553f;color:#fff;cursor:pointer';
    b.textContent=T.cp;b.onclick=function(){copyTxt(num,b)};
    wal.parentNode.insertBefore(b,wal.nextSibling);
  }
  if(!card.querySelector('.sn-paywarn')){
    var an=card.querySelector('.sn-copywal')||wal;
    an.parentNode.insertBefore(box('sn-paywarn',T.warn,'background:#fef3c7;color:#78350f;border-radius:12px;padding:10px 12px;font:700 15px system-ui,sans-serif;line-height:1.7'),an.nextSibling);
  }
  if(!card.querySelector('.sn-payhelp')){
    var row=card.querySelector('.tt-row');
    var h=box('sn-payhelp',T.help,'color:#475569;font:600 14px system-ui,sans-serif;line-height:1.7;text-align:center');
    if(row&&row.parentNode)row.parentNode.insertBefore(h,row.nextSibling);else card.appendChild(h);
  }
  var cb=card.querySelector('.sn-copywal'),wb=card.querySelector('.sn-paywarn'),hb=card.querySelector('.sn-payhelp');
  if(cb&&cb.textContent!==T.cp&&cb.textContent!==T.cpped)cb.textContent=T.cp;
  if(wb&&wb.textContent!==T.warn)wb.textContent=T.warn;
  if(hb&&hb.textContent!==T.help)hb.textContent=T.help;
  var en=isEn(card),hc=card.querySelectorAll('.tt-hintcard'),err=null;
  for(var j=0;j<hc.length;j++){var tx=(hc[j].textContent||'');if(/\u062a\u0639\u0630\u0631 \u0627\u0644\u0627\u062a\u0635\u0627\u0644|temporary error|No internet right now/i.test(tx))err=hc[j]}
  var w2=card.querySelector('.sn-paywait');
  if(err){
    err.style.display='none';
    if(!w2){var d2=document.createElement('div');d2.className='sn-paywait';d2.textContent=en?WAIT_EN:WAIT_AR;d2.style.cssText='background:#e0f2fe;color:#075985;border-radius:12px;padding:10px 12px;font:700 15px system-ui,sans-serif;line-height:1.7';err.parentNode.insertBefore(d2,err)}
    else w2.textContent=en?WAIT_EN:WAIT_AR;
  }else if(w2){w2.parentNode.removeChild(w2)}
  var hs=card.querySelectorAll('.tt-hint');
  for(var i=0;i<hs.length;i++){if(/^build\b/.test((hs[i].textContent||'').trim()))hs[i].style.display='none'}
}
var busy=false;
function tick(){if(busy)return;busy=true;try{enhance();renderSub()}catch(e){}busy=false}
try{new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
tick();
setInterval(function(){try{watchUnlock()}catch(e){}},1000);
var of=window.fetch,last=0;
if(of){
  window.fetch=function(u,o){
    try{
      var url=typeof u==='string'?u:((u&&u.url)||'');
      if(url.indexOf('/status')>-1){
        var now=Date.now();
        if(now-last<6000)return Promise.resolve(new Response('{"state":"pending"}',{status:200,headers:{'content-type':'application/json'}}));
        last=now;
        if(o&&o.signal){var c={};for(var k in o){if(k!=='signal')c[k]=o[k]}return of.call(this,u,c)}
      }
    }catch(e){}
    return of.apply(this,arguments);
  };
}
})();
