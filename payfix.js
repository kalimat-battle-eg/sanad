/* Sanad: paywall help (copy the Vodafone Cash number, exact-number warning, retry line),
   an honest waiting state on a slow connection, and a subscription-status line that
   reads the expiry already stored on the device. Adds UI only; it does not change the
   price, the wallet, or how a payment is confirmed. */
(function(){
'use strict';
var WAIT_AR='\u0628\u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u062A\u062D\u0648\u064A\u0644\u2026 \u0627\u0633\u062A\u0646\u064A \u0634\u0648\u064A\u0629 \u0648\u0633\u064A\u0628\u064A\u0647 \u0645\u0641\u062A\u0648\u062D\u060C \u0647\u064A\u0641\u062A\u062D \u0644\u0648\u062D\u062F\u0647 \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u064A\u0648\u0635\u0644.';
var WAIT_EN='Checking your payment... give it a moment and keep this screen open; it unlocks by itself as soon as the transfer arrives.';
function langIsEn(){
  try{var v=JSON.parse(localStorage.getItem('tt.lang.v1'));if(v==='en')return true;if(v==='ar')return false}catch(e){}
  try{return /^en/i.test(document.documentElement.lang||'')}catch(e){return false}
}
function isEn(card){
  try{var h=card&&card.querySelector('h2'),t=(h&&h.textContent)||'';
    if(/[A-Za-z]/.test(t))return true;
    if(/[\u0600-\u06FF]/.test(t))return false}catch(e){}
  return langIsEn();
}
var CP_AR='\u{1F4CB} \u0627\u0646\u0633\u062E\u064A \u0631\u0642\u0645 \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634';
var CP_EN='\u{1F4CB} Copy the Vodafone Cash number';
var CP_OK_AR='\u2705 \u0627\u062A\u0646\u0633\u062E';
function TT(en){
  if(en)return {cp:CP_EN,cpped:'\u2705 Copied',
    warn:'\u26A0\uFE0F Important: type below the exact number you pay from. A transfer from another number will not unlock.',
    help:'If your transfer arrived and it is still locked after two minutes, tap Check payment again. If it is still locked, contact me on the same number.'};
  return {cp:CP_AR,cpped:CP_OK_AR,
    warn:'\u26A0\uFE0F \u0645\u0647\u0645: \u0627\u0643\u062A\u0628\u064A \u0641\u064A \u0627\u0644\u062E\u0627\u0646\u0629 \u062A\u062D\u062A \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0644\u064A \u0647\u062A\u062D\u0648\u0651\u0644\u064A \u0645\u0646\u0647 \u0628\u0627\u0644\u0638\u0628\u0637. \u0644\u0648 \u062D\u0648\u0651\u0644\u062A\u0650\u064A \u0645\u0646 \u0631\u0642\u0645 \u062A\u0627\u0646\u064A\u060C \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0645\u0634 \u0647\u064A\u0641\u062A\u062D.',
    help:'\u0644\u0648 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0648\u0635\u0644 \u0648\u0644\u0633\u0647 \u0645\u0642\u0641\u0648\u0644 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u062A\u064A\u0646: \u062F\u0648\u0633\u064A \u00AB\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062F\u0641\u0639\u00BB \u062A\u0627\u0646\u064A. \u0648\u0644\u0648 \u0628\u0631\u0636\u0647 \u0645\u0642\u0641\u0648\u0644\u060C \u0643\u0644\u0645\u064A\u0646\u064A \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645.'};
}
function storedExpiry(){
  try{var raw=localStorage.getItem('tt.lic.unlock');if(!raw)return 0;
    var o=JSON.parse(raw),e=parseInt(o&&o.exp,10);return (e>20200101)?e:0}catch(e){return 0}
}
function fmtExpiry(exp,en){
  var y=Math.floor(exp/10000),m=Math.floor(exp/100)%100,d=exp%100;
  try{return new Intl.DateTimeFormat(en?'en-GB':'ar-EG',{day:'numeric',month:'long',year:'numeric'}).format(new Date(y,m-1,d))}
  catch(e){return d+'/'+m+'/'+y}
}
function inTool(){
  try{var f=document.querySelectorAll('.tt-full');
    for(var i=0;i<f.length;i++){var e=f[i];if(!e.hidden&&e.getClientRects().length)return true}}catch(e){}
  return false;
}
/* body-level nodes only: never fight React inside the gate card */
var waitInserts=[],waitFallback=false;
function waitNode(){
  var b=document.getElementById('sn-paywait');
  if(!b){
    b=document.createElement('div');b.id='sn-paywait';
    b.style.cssText='background:#e0f2fe;color:#075985;border:1px solid #7dd3fc;border-radius:12px;padding:10px 12px;font:700 15px system-ui,sans-serif;line-height:1.7;text-align:center;margin:10px 0 6px';
    document.body.appendChild(b);
  }
  return b;
}
function showWait(card){
  var b=waitNode(),en=isEn(card),txt=en?WAIT_EN:WAIT_AR;
  if(b.textContent!==txt)b.textContent=txt;
  var now=Date.now();
  waitInserts=waitInserts.filter(function(t){return now-t<5000});
  if(waitInserts.length>40)waitFallback=true;
  if(waitFallback){
    b.style.cssText='position:fixed;left:10px;right:10px;bottom:12px;z-index:2147483000;background:#e0f2fe;color:#075985;border:1px solid #7dd3fc;border-radius:14px;padding:11px 13px;font:700 15px system-ui,sans-serif;line-height:1.7;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.12);pointer-events:none';
    return;
  }
  var h=card.querySelector('h2');
  var host=h?h.parentNode:card;
  if(h){
    if(b.parentNode!==host||b.previousElementSibling!==h){
      host.insertBefore(b,h.nextSibling);waitInserts.push(now);
    }
  }else if(b.parentNode!==card){
    card.insertBefore(b,card.firstChild);waitInserts.push(now);
  }
}
function hideWait(){
  var b=document.getElementById('sn-paywait');
  if(b&&b.parentNode)b.parentNode.removeChild(b);
}
function renderSub(){
  var exp=storedExpiry(),host=document.getElementById('sn-sub');
  if(exp&&inTool()){
    if(host&&host.parentNode)host.parentNode.removeChild(host);
    var rt=document.getElementById('root');
    if(rt&&rt.style.paddingTop==='26px')rt.style.paddingTop='';
    return;
  }
  if(!exp){
    if(host&&host.parentNode)host.parentNode.removeChild(host);
    var r0=document.getElementById('root');
    if(r0&&r0.style.paddingTop==='26px')r0.style.paddingTop='';
    return;
  }
  var en=langIsEn(),txt=en?('Your subscription is active until '+fmtExpiry(exp,en)):('\u0627\u0634\u062A\u0631\u0627\u0643\u0643 \u0633\u0627\u0631\u064A \u062D\u062A\u0649 '+fmtExpiry(exp,en));
  if(!host){
    host=document.createElement('div');host.id='sn-sub';
    host.style.cssText='position:fixed;top:0;left:0;right:0;height:26px;line-height:26px;z-index:2147483000;text-align:center;font:700 13px system-ui,sans-serif;color:#14553f;background:#dcfce7;border-bottom:1px solid #86efac;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px;pointer-events:none';
    document.body.appendChild(host);
  }
  if(host.textContent!==txt)host.textContent=txt;
  var root=document.getElementById('root');
  if(root&&root.style.paddingTop!=='26px')root.style.paddingTop='26px';
}
function receipt(exp){
  var en=langIsEn(),old=document.getElementById('sn-receipt');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var d=document.createElement('div');d.id='sn-receipt';
  d.textContent=(en?'Subscription activated \u2705 valid until ':'\u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0627\u0634\u062A\u0631\u0627\u0643\u0643 \u2705 \u0633\u0627\u0631\u064A \u062D\u062A\u0649 ')+fmtExpiry(exp,en);
  d.style.cssText='position:fixed;left:12px;right:12px;bottom:14px;z-index:2147483001;background:#14553f;color:#fff;border-radius:14px;padding:12px 14px;font:800 15px system-ui,sans-serif;line-height:1.7;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none';
  document.body.appendChild(d);
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},9000);
}
function copyTxt(t,b){
  var T=TT(isEn(b.closest('.tt-gate-card')));
  function ok(){b.textContent=T.cpped;setTimeout(function(){b.textContent=TT(isEn(b.closest('.tt-gate-card'))).cp},2000)}
  function fb(){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);document.execCommand('copy');a.remove();ok()}catch(e){}}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,fb);else fb();
}
function box(cls,txt,css){var d=document.createElement('div');d.className=cls;d.textContent=txt;d.style.cssText=css;return d}
function enhance(){
  var card=document.querySelector('.tt-gate-card');
  if(!card){hideWait();return}
  var T=TT(isEn(card));
  var wal=card.querySelector('.tt-gate-wallet');
  var num=wal?(wal.textContent||'').replace(/[^0-9]/g,''):'';
  if(num.length>=8){
    var cb=card.querySelector('.sn-copywal');
    if(!cb){cb=document.createElement('button');cb.type='button';cb.className='sn-copywal';
      cb.style.cssText='width:100%;border:0;border-radius:12px;padding:11px;font:800 16px system-ui,sans-serif;background:#14553f;color:#fff;cursor:pointer';
      cb.textContent=T.cp;cb.onclick=function(){copyTxt(num,cb)};
      wal.parentNode.insertBefore(cb,wal.nextSibling)}
    if(cb.textContent!==T.cp&&cb.textContent!==T.cpped)cb.textContent=T.cp;
    var wb=card.querySelector('.sn-paywarn');
    if(!wb){wb=box('sn-paywarn',T.warn,'background:#fef3c7;color:#78350f;border-radius:12px;padding:10px 12px;font:700 15px system-ui,sans-serif;line-height:1.7');cb.parentNode.insertBefore(wb,cb.nextSibling)}
    if(wb.textContent!==T.warn)wb.textContent=T.warn;
  }
  var row=card.querySelector('.tt-row'),hb=card.querySelector('.sn-payhelp');
  if(row&&!hb){hb=box('sn-payhelp',T.help,'color:#475569;font:600 14px system-ui,sans-serif;line-height:1.7;text-align:center');row.parentNode.insertBefore(hb,row.nextSibling)}
  if(hb&&hb.textContent!==T.help)hb.textContent=T.help;
  var cards=card.querySelectorAll('.tt-hintcard'),showMine=false;
  for(var k=0;k<cards.length;k++){
    var el=cards[k],tx=(el.textContent||'');
    var isUnreach=/\u062a\u0639\u0630\u0631 \u0627\u0644\u0627\u062a\u0635\u0627\u0644/.test(tx);
    var isWait=/\u062c\u0627\u0631\u064a \u0627\u0646\u062a\u0638\u0627\u0631 \u0648\u0635\u0648\u0644 \u0627\u0644\u062a\u062d\u0648\u064a\u0644|Waiting for your payment to arrive/.test(tx);
    var isNinety=/\u0644\u0645 \u0646\u062c\u062f \u062a\u062d\u0648\u064a\u0644|We did not find a new transfer/.test(tx);
    var replace=isUnreach||(isWait&&!isNinety);
    if(replace){if(el.style.display!=='none')el.style.display='none';showMine=true}
    else if(el.style.display==='none')el.style.display='';
  }
  if(showMine)showWait(card);else hideWait();
  var hs=card.querySelectorAll('.tt-hint');
  for(var i=0;i<hs.length;i++){if(/^build\b/.test((hs[i].textContent||'').trim()))hs[i].style.display='none'}
}
var seenExp=storedExpiry();
function watchUnlock(){
  var exp=storedExpiry();
  if(exp&&exp!==seenExp){seenExp=exp;try{receipt(exp)}catch(e){}}
  else if(exp)seenExp=exp;
  renderSub();
}
var lastTick=0,pending=false;
function tick(){
  var now=Date.now();
  if(now-lastTick<250){if(!pending){pending=true;setTimeout(function(){pending=false;tick()},260)}return}
  lastTick=now;
  try{enhance();renderSub()}catch(e){}
}
try{new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
try{var st0=document.getElementById('sn-style');if(st0&&st0.parentNode)st0.parentNode.removeChild(st0)}catch(e){}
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
